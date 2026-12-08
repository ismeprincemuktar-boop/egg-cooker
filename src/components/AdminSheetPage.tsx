import React, { useState, useEffect, useMemo } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  User,
} from 'firebase/auth';
import {
  collection,
  query,
  orderBy,
  limit,
  onSnapshot,
  doc,
  getDoc,
} from 'firebase/firestore';
import {
  Search,
  Download,
  LogOut,
  ArrowLeft,
  Phone,
  MessageSquare,
  Trash2,
  X,
  RefreshCw,
  ShieldAlert,
  Inbox,
  Check,
  ExternalLink,
  Copy,
} from 'lucide-react';
import {
  auth,
  db,
  googleProvider,
  FIREBASE_PROJECT_ID,
  BOOTSTRAPPED_ADMIN_EMAIL,
  ORDER_STATUS_OPTIONS,
  OrderStatus,
  OperationType,
  handleFirestoreError,
  saveOrderToFirestore,
  updateOrderStatusInFirestore,
  deleteOrderFromFirestore,
} from '../firebase';
import { OrderRecord } from '../types';
import { NIGERIAN_STATES } from '../data/landingData';

interface LiveOrder extends OrderRecord {
  numericTotal?: number;
  source?: 'firestore' | 'server';
}

const STATUS_STYLE: Record<string, string> = {
  Pending: 'bg-amber-50 text-amber-800 border-amber-200',
  Confirmed: 'bg-sky-50 text-sky-800 border-sky-200',
  Dispatched: 'bg-indigo-50 text-indigo-800 border-indigo-200',
  Delivered: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  Cancelled: 'bg-red-50 text-red-800 border-red-200',
};

function normalizeWhatsappUrl(rawPhone: string, order: LiveOrder): string {
  let digits = rawPhone.replace(/[^0-9]/g, '');
  if (digits.startsWith('0')) {
    digits = '234' + digits.slice(1);
  } else if (digits.length === 10 && /^[789]/.test(digits)) {
    digits = '234' + digits;
  }
  const msg = `Hello ${order.name}, this is regarding your EGG COOKER order ${order.id} (${order.packageTitle} - ${order.totalAmount}) for delivery to ${order.address}, ${order.city}, ${order.state}.`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(msg)}`;
}

export const AdminSheetPage: React.FC = () => {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAuthorizedAdmin, setIsAuthorizedAdmin] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [unauthorizedDomain, setUnauthorizedDomain] = useState<string | null>(null);
  const [copiedDomain, setCopiedDomain] = useState(false);

  const [firestoreOrders, setFirestoreOrders] = useState<LiveOrder[]>([]);
  const [serverOrders, setServerOrders] = useState<LiveOrder[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [snapshotError, setSnapshotError] = useState<string | null>(null);

  // Filters & search state
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [stateFilter, setStateFilter] = useState<string>('All');

  // Row interaction state
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [selectedOrder, setSelectedOrder] = useState<LiveOrder | null>(null);
  const [syncingServerOrders, setSyncingServerOrders] = useState(false);

  // 1. Auth readiness gate + Admin verification
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setAuthError(null);

      if (!currentUser) {
        setIsAuthorizedAdmin(false);
        setAuthReady(true);
        return;
      }

      const isBootstrapped =
        currentUser.emailVerified &&
        currentUser.email?.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase();

      if (isBootstrapped) {
        setIsAuthorizedAdmin(true);
        setAuthReady(true);
        return;
      }

      try {
        const adminDoc = await getDoc(doc(db, 'admins', currentUser.uid));
        setIsAuthorizedAdmin(adminDoc.exists() && Boolean(currentUser.emailVerified));
      } catch {
        setIsAuthorizedAdmin(false);
      } finally {
        setAuthReady(true);
      }
    });

    return unsubscribe;
  }, []);

  // 2. Real-time Firestore listener (gated strictly on verified admin auth)
  useEffect(() => {
    if (!authReady || !user || !isAuthorizedAdmin) {
      setLoadingOrders(false);
      return;
    }

    setLoadingOrders(true);
    setSnapshotError(null);

    const pathForList = 'orders';
    const liveQuery = query(
      collection(db, pathForList),
      orderBy('createdAt', 'desc'),
      limit(200)
    );

    const unsubscribe = onSnapshot(
      liveQuery,
      (snapshot) => {
        const rows: LiveOrder[] = snapshot.docs.map((d) => {
          const data = d.data() as Record<string, unknown>;
          return {
            id: String(data.id || d.id),
            timestamp: String(data.timestamp || ''),
            name: String(data.name || ''),
            phone: String(data.phone || ''),
            whatsapp: String(data.whatsapp || data.phone || ''),
            email: String(data.email || ''),
            address: String(data.address || ''),
            state: String(data.state || ''),
            city: String(data.city || ''),
            quantity: Number(data.quantity) || 1,
            packageTitle: String(data.packageTitle || ''),
            totalAmount: String(data.totalAmount || '₦0'),
            numericTotal:
              typeof data.numericTotal === 'number'
                ? data.numericTotal
                : Number(String(data.totalAmount || '0').replace(/[^0-9.]/g, '')) || 0,
            orderBump: Boolean(data.orderBump),
            orderBumpItem: String(data.orderBumpItem || ''),
            status: String(data.status || 'Pending'),
            source: 'firestore',
          };
        });
        setFirestoreOrders(rows);
        setLoadingOrders(false);
      },
      (error) => {
        setLoadingOrders(false);
        setSnapshotError(error.message || 'Permission denied reading orders.');
        try {
          handleFirestoreError(error, OperationType.LIST, pathForList);
        } catch {
          // Recorded for diagnostics and displayed in UI error banner
        }
      }
    );

    return unsubscribe;
  }, [authReady, user, isAuthorizedAdmin]);

  // 3. Also load any orders still in current Express server memory (e.g., pre-Firestore session orders)
  useEffect(() => {
    if (!authReady || !user || !isAuthorizedAdmin) return;

    fetch('/api/orders')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.success && Array.isArray(data.orders)) {
          const mapped: LiveOrder[] = data.orders.map((o: OrderRecord) => ({
            ...o,
            numericTotal: Number(String(o.totalAmount || '0').replace(/[^0-9.]/g, '')) || 0,
            source: 'server',
          }));
          setServerOrders(mapped);
        }
      })
      .catch(() => {
        // Ignore if static hosting without Express backend
      });
  }, [authReady, user, isAuthorizedAdmin]);

  // Merge Firestore live orders with any unsynced in-memory server orders
  const allOrders = useMemo(() => {
    const seen = new Set(firestoreOrders.map((o) => o.id));
    const unsyncedServer = serverOrders.filter((o) => !seen.has(o.id));
    return [...firestoreOrders, ...unsyncedServer];
  }, [firestoreOrders, serverOrders]);

  const unsyncedServerCount = useMemo(() => {
    const seen = new Set(firestoreOrders.map((o) => o.id));
    return serverOrders.filter((o) => !seen.has(o.id)).length;
  }, [firestoreOrders, serverOrders]);

  const handleSyncServerOrders = async () => {
    const seen = new Set(firestoreOrders.map((o) => o.id));
    const missing = serverOrders.filter((o) => !seen.has(o.id));
    if (missing.length === 0) return;
    setSyncingServerOrders(true);
    try {
      for (const order of missing) {
        await saveOrderToFirestore(order);
      }
    } catch (err) {
      console.error('Failed to sync server orders:', err);
    } finally {
      setSyncingServerOrders(false);
    }
  };

  // Client-side instant multi-field search + filters
  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allOrders.filter((order) => {
      if (statusFilter !== 'All' && order.status !== statusFilter) {
        return false;
      }
      if (stateFilter !== 'All' && order.state.toLowerCase() !== stateFilter.toLowerCase()) {
        return false;
      }
      if (!q) return true;

      const searchable = [
        order.id,
        order.name,
        order.phone,
        order.whatsapp,
        order.email || '',
        order.state,
        order.city,
        order.address,
        order.packageTitle,
        order.totalAmount,
        order.status,
        order.timestamp,
      ]
        .join(' ')
        .toLowerCase();

      return searchable.includes(q);
    });
  }, [allOrders, searchQuery, statusFilter, stateFilter]);

  // Live metrics from filtered/all orders
  const metrics = useMemo(() => {
    const total = allOrders.length;
    const pending = allOrders.filter((o) => o.status === 'Pending').length;
    const delivered = allOrders.filter((o) => o.status === 'Delivered').length;
    const revenue = allOrders
      .filter((o) => o.status !== 'Cancelled')
      .reduce(
        (sum, o) =>
          sum + (o.numericTotal ?? (Number(String(o.totalAmount).replace(/[^0-9.]/g, '')) || 0)),
        0
      );
    return { total, pending, delivered, revenue };
  }, [allOrders]);

  const handleSignIn = async () => {
    setAuthError(null);
    setUnauthorizedDomain(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error: unknown) {
      const errCode =
        typeof error === 'object' && error !== null && 'code' in error
          ? String((error as { code?: string }).code || '')
          : '';
      const errMsg = error instanceof Error ? error.message : 'Google Sign-In failed.';

      if (errCode === 'auth/unauthorized-domain' || errMsg.includes('auth/unauthorized-domain')) {
        const currentHost = window.location.hostname;
        setUnauthorizedDomain(currentHost);
        setAuthError(
          `This domain (${currentHost}) is not yet added to Firebase Authorized Domains.`
        );
      } else if (errCode === 'auth/popup-blocked') {
        setAuthError('Google Sign-In popup was blocked by your browser. Please allow popups and try again.');
      } else if (errCode === 'auth/popup-closed-by-user') {
        setAuthError('Sign-in popup was closed before completing login. Tap Sign In with Google to try again.');
      } else {
        setAuthError(errMsg);
      }
    }
  };

  const handleCopyDomain = async () => {
    if (!unauthorizedDomain) return;
    try {
      await navigator.clipboard.writeText(unauthorizedDomain);
      setCopiedDomain(true);
      setTimeout(() => setCopiedDomain(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setFirestoreOrders([]);
    setServerOrders([]);
  };

  const handleStatusChange = async (order: LiveOrder, nextStatus: OrderStatus) => {
    setUpdatingId(order.id);
    try {
      if (order.source === 'server') {
        await saveOrderToFirestore(order);
      }
      await updateOrderStatusInFirestore(order.id, nextStatus);
      if (selectedOrder?.id === order.id) {
        setSelectedOrder({ ...selectedOrder, status: nextStatus });
      }
    } catch (error) {
      setSnapshotError(error instanceof Error ? error.message : 'Failed to update status.');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDeleteOrder = async (order: LiveOrder) => {
    setUpdatingId(order.id);
    try {
      if (order.source !== 'server') {
        await deleteOrderFromFirestore(order.id);
      }
      setConfirmDeleteId(null);
      if (selectedOrder?.id === order.id) {
        setSelectedOrder(null);
      }
    } catch (error) {
      setSnapshotError(error instanceof Error ? error.message : 'Failed to delete order.');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleExportCsv = () => {
    const headers = [
      'Order ID',
      'Timestamp',
      'Customer Name',
      'Phone',
      'WhatsApp',
      'Email',
      'State',
      'City',
      'Address',
      'Quantity',
      'Package',
      'Total Amount',
      'Status',
    ];
    const escapeCell = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const rows = filteredOrders.map((o) =>
      [
        o.id,
        o.timestamp,
        o.name,
        o.phone,
        o.whatsapp,
        o.email || '',
        o.state,
        o.city,
        o.address,
        o.quantity,
        o.packageTitle,
        o.totalAmount,
        o.status,
      ]
        .map(escapeCell)
        .join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `egg-cooker-orders-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Top Bar shared cleanly across states (3-zone contract)
  const renderTopBar = () => (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="/sheet"
          className="text-lg font-extrabold tracking-tight text-[#021d3a] whitespace-nowrap shrink-0"
        >
          Egg Cooker Orders
        </a>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          <button
            type="button"
            onClick={() => {
              setStatusFilter('All');
              setStateFilter('All');
              setSearchQuery('');
            }}
            className="hover:text-[#021d3a] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            All Orders
          </button>
          <button
            type="button"
            onClick={() => setStatusFilter('Pending')}
            className="hover:text-[#021d3a] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Pending Dispatch
          </button>
          <button
            type="button"
            onClick={() => setStatusFilter('Delivered')}
            className="hover:text-[#021d3a] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Delivered
          </button>
          <a
            href="/"
            className="hover:text-[#021d3a] transition-colors whitespace-nowrap shrink-0"
          >
            View Storefront
          </a>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          {user && isAuthorizedAdmin ? (
            <>
              <button
                type="button"
                onClick={handleExportCsv}
                disabled={filteredOrders.length === 0}
                className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#021d3a] text-white hover:bg-[#062b52] disabled:opacity-40 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export CSV</span>
              </button>
              <button
                type="button"
                onClick={handleSignOut}
                className="px-3 py-2 rounded-lg text-xs font-semibold border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            </>
          ) : (
            <a
              href="/"
              className="px-3.5 py-2 rounded-lg text-xs font-semibold border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Storefront</span>
            </a>
          )}
        </div>
      </div>
    </header>
  );

  // Auth loading state
  if (!authReady) {
    return (
      <div className="min-h-screen bg-[#f4f7fb] text-slate-900">
        {renderTopBar()}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="space-y-4">
            <div className="h-10 w-64 bg-slate-200 rounded-lg animate-pulse" />
            <div className="h-64 w-full bg-white border border-slate-200 rounded-xl animate-pulse" />
          </div>
        </main>
      </div>
    );
  }

  // Unauthenticated or unauthorized view
  if (!user || !isAuthorizedAdmin) {
    return (
      <div className="min-h-screen bg-[#f4f7fb] text-slate-900">
        {renderTopBar()}
        <main className="max-w-lg mx-auto px-4 py-16">
          <div className="bg-white border border-slate-200 rounded-2xl p-8 space-y-6 text-center">
            <div className="space-y-2">
              <h1 className="text-2xl font-extrabold text-[#021d3a]">
                Admin Order Sheet
              </h1>
              <p className="text-sm text-slate-600 leading-relaxed">
                {!user
                  ? 'Sign in with your authorized store Google account to view real-time customer orders, search deliveries across Nigeria, and update dispatch status.'
                  : `Signed in as ${user.email}, which does not have admin permission for this store sheet.`}
              </p>
            </div>

            {authError && (
              <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 font-medium text-left space-y-3">
                <div className="flex items-start gap-2">
                  <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                  <span>{authError}</span>
                </div>

                {unauthorizedDomain && (
                  <div className="pt-2 border-t border-red-200/80 space-y-2.5 text-slate-700">
                    <p className="font-semibold text-red-900">
                      To fix this in 10 seconds:
                    </p>
                    <ol className="list-decimal list-inside space-y-1 text-[11px] leading-relaxed">
                      <li>Open Firebase Authentication Settings below.</li>
                      <li>
                        Go to <span className="font-semibold">Authorized domains</span> → click <span className="font-semibold">Add domain</span>.
                      </li>
                      <li>
                        Paste <code className="px-1.5 py-0.5 bg-white border border-red-200 rounded font-mono text-red-900">{unauthorizedDomain}</code> and save.
                      </li>
                    </ol>
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={handleCopyDomain}
                        className="px-3 py-1.5 rounded-lg bg-white border border-red-200 hover:bg-red-100/50 text-red-900 font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        {copiedDomain ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy {unauthorizedDomain}</span>
                          </>
                        )}
                      </button>
                      <a
                        href={`https://console.firebase.google.com/project/${FIREBASE_PROJECT_ID}/authentication/settings`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-lg bg-[#021d3a] text-[#f8e71c] hover:bg-[#062b52] font-semibold inline-flex items-center gap-1.5"
                      >
                        <span>Open Firebase Settings</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              {!user ? (
                <button
                  type="button"
                  onClick={handleSignIn}
                  className="px-6 py-3 rounded-xl bg-[#021d3a] hover:bg-[#062b52] text-[#f8e71c] font-bold text-sm transition-colors cursor-pointer whitespace-nowrap"
                >
                  Sign In with Google
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="px-6 py-3 rounded-xl bg-[#021d3a] hover:bg-[#062b52] text-white font-bold text-sm transition-colors cursor-pointer whitespace-nowrap"
                >
                  Switch Google Account
                </button>
              )}
              <a
                href="/"
                className="px-5 py-3 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 font-semibold text-sm transition-colors whitespace-nowrap"
              >
                Back to Landing Page
              </a>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f4f7fb] text-slate-900">
      {renderTopBar()}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* Header Row & Live Metadata */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <span>Live Order Sheet</span>
              <span aria-hidden="true">/</span>
              <span>{user.email}</span>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-700 font-semibold">Real-Time Sync Active</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#021d3a] mt-1">
              Customer Orders
            </h1>
          </div>

          {unsyncedServerCount > 0 && (
            <button
              type="button"
              onClick={handleSyncServerOrders}
              disabled={syncingServerOrders}
              className="px-4 py-2 rounded-lg bg-[#f8e71c] hover:bg-[#fde047] text-[#021d3a] text-xs font-bold transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${syncingServerOrders ? 'animate-spin' : ''}`} />
              <span>Sync {unsyncedServerCount} Session Order(s) to Cloud</span>
            </button>
          )}
        </div>

        {/* 4-Column Summary KPI Strip (Flat 1px border, tabular-nums, no nested cards) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5">
            <p className="text-xs font-semibold text-slate-500">Total Orders</p>
            <p className="text-2xl sm:text-3xl font-extrabold font-mono text-[#021d3a] mt-1">
              {metrics.total}
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5">
            <p className="text-xs font-semibold text-slate-500">Pending Dispatch</p>
            <p className="text-2xl sm:text-3xl font-extrabold font-mono text-amber-700 mt-1">
              {metrics.pending}
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5">
            <p className="text-xs font-semibold text-slate-500">Delivered</p>
            <p className="text-2xl sm:text-3xl font-extrabold font-mono text-emerald-700 mt-1">
              {metrics.delivered}
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5">
            <p className="text-xs font-semibold text-slate-500">Order Volume</p>
            <p className="text-2xl sm:text-3xl font-extrabold font-mono text-[#021d3a] mt-1">
              ₦{metrics.revenue.toLocaleString()}
            </p>
          </div>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            {/* Search input */}
            <div className="md:col-span-8 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by Order ID, customer name, state, city, address, phone, or package..."
                className="w-full pl-10 pr-10 py-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#021d3a]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* State selector */}
            <div className="md:col-span-4">
              <select
                value={stateFilter}
                onChange={(e) => setStateFilter(e.target.value)}
                aria-label="Filter by State"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-slate-50 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#021d3a] cursor-pointer"
              >
                <option value="All">All Nigerian States</option>
                {NIGERIAN_STATES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Interactive Status Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
              {['All', ...ORDER_STATUS_OPTIONS].map((status) => {
                const active = statusFilter === status;
                return (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setStatusFilter(status)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-[#021d3a] shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {status}
                  </button>
                );
              })}
            </div>

            <div className="text-xs font-medium text-slate-500 font-mono">
              Showing {filteredOrders.length} of {allOrders.length} orders
            </div>
          </div>
        </div>

        {/* Error banner */}
        {snapshotError && (
          <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-800 flex items-center gap-2.5">
            <ShieldAlert className="w-4 h-4 text-red-600 shrink-0" />
            <span>{snapshotError}</span>
          </div>
        )}

        {/* Data View: Loading / Empty / Populated Table & Mobile Cards */}
        {loadingOrders ? (
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-100">
            {[...Array(5)].map((_, idx) => (
              <div key={idx} className="p-4 flex items-center justify-between gap-4">
                <div className="h-4 w-28 bg-slate-100 rounded animate-pulse" />
                <div className="h-4 w-40 bg-slate-100 rounded animate-pulse" />
                <div className="h-4 w-32 bg-slate-100 rounded animate-pulse hidden sm:block" />
                <div className="h-4 w-24 bg-slate-100 rounded animate-pulse" />
              </div>
            ))}
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-3">
            <div className="w-12 h-12 mx-auto rounded-xl bg-slate-100 flex items-center justify-center text-slate-500">
              <Inbox className="w-6 h-6" />
            </div>
            <h2 className="text-lg font-bold text-[#021d3a]">
              {allOrders.length === 0 ? 'No Orders Submitted Yet' : 'No Matching Orders'}
            </h2>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              {allOrders.length === 0
                ? 'New orders submitted from the landing page will appear here instantly in real time.'
                : 'No orders matched your current search or state/status filters.'}
            </p>
            {(searchQuery || statusFilter !== 'All' || stateFilter !== 'All') && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setStatusFilter('All');
                  setStateFilter('All');
                }}
                className="px-4 py-2 rounded-lg bg-[#021d3a] text-white text-xs font-semibold hover:bg-[#062b52] transition-colors cursor-pointer"
              >
                Clear All Filters
              </button>
            )}
          </div>
        ) : (
          <>
            {/* Desktop High-Density Table */}
            <div className="hidden lg:block bg-white border border-slate-200 rounded-xl overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    <th className="py-3 px-4">Order ID & Time</th>
                    <th className="py-3 px-4">Customer</th>
                    <th className="py-3 px-4">Phone / WhatsApp</th>
                    <th className="py-3 px-4">State, City & Address</th>
                    <th className="py-3 px-4">Package</th>
                    <th className="py-3 px-4 text-right">Total</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {filteredOrders.map((order) => (
                    <tr
                      key={order.id}
                      onClick={() => setSelectedOrder(order)}
                      className="hover:bg-slate-50/90 transition-colors cursor-pointer"
                    >
                      <td className="py-3 px-4 align-top whitespace-nowrap">
                        <div className="font-mono font-bold text-[#021d3a] text-xs">
                          {order.id}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5 font-mono">
                          {order.timestamp}
                        </div>
                      </td>

                      <td className="py-3 px-4 align-top">
                        <div className="font-semibold text-slate-900">{order.name}</div>
                        {order.email && (
                          <div className="text-xs text-slate-500 truncate max-w-[180px]">
                            {order.email}
                          </div>
                        )}
                      </td>

                      <td
                        className="py-3 px-4 align-top whitespace-nowrap"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="font-mono text-xs text-slate-800">{order.phone}</div>
                        <div className="flex items-center gap-2 mt-1">
                          <a
                            href={`tel:${order.phone}`}
                            className="text-[11px] font-semibold text-[#021d3a] hover:underline inline-flex items-center gap-1"
                          >
                            <Phone className="w-3 h-3" /> Call
                          </a>
                          <span className="text-slate-300">·</span>
                          <a
                            href={normalizeWhatsappUrl(order.whatsapp || order.phone, order)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[11px] font-semibold text-emerald-700 hover:underline inline-flex items-center gap-1"
                          >
                            <MessageSquare className="w-3 h-3" /> WhatsApp
                          </a>
                        </div>
                      </td>

                      <td className="py-3 px-4 align-top max-w-xs">
                        <div className="font-semibold text-slate-900 text-xs">
                          {order.state} · {order.city}
                        </div>
                        <div className="text-xs text-slate-600 line-clamp-2 mt-0.5">
                          {order.address}
                        </div>
                      </td>

                      <td className="py-3 px-4 align-top whitespace-nowrap">
                        <div className="text-xs font-semibold text-slate-800">
                          {order.packageTitle}
                        </div>
                        <div className="text-[11px] text-slate-500 font-mono">
                          Qty: {order.quantity}
                        </div>
                      </td>

                      <td className="py-3 px-4 align-top text-right whitespace-nowrap font-mono font-bold text-[#021d3a]">
                        {order.totalAmount}
                      </td>

                      <td
                        className="py-3 px-4 align-top whitespace-nowrap"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <select
                          value={order.status}
                          disabled={updatingId === order.id}
                          onChange={(e) =>
                            handleStatusChange(order, e.target.value as OrderStatus)
                          }
                          aria-label={`Status for ${order.id}`}
                          className={`px-2.5 py-1 rounded-md border text-xs font-semibold cursor-pointer focus:outline-none ${
                            STATUS_STYLE[order.status] || 'bg-slate-50 text-slate-700 border-slate-200'
                          }`}
                        >
                          {ORDER_STATUS_OPTIONS.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </td>

                      <td
                        className="py-3 px-4 align-top text-right whitespace-nowrap"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {confirmDeleteId === order.id ? (
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => handleDeleteOrder(order)}
                              disabled={updatingId === order.id}
                              className="px-2 py-1 rounded bg-red-600 text-white text-[11px] font-bold hover:bg-red-700 cursor-pointer"
                            >
                              Delete
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="px-2 py-1 rounded bg-slate-100 text-slate-700 text-[11px] font-semibold hover:bg-slate-200 cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(order.id)}
                            aria-label={`Delete order ${order.id}`}
                            className="p-1.5 rounded-md text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile & Tablet Order Cards */}
            <div className="lg:hidden space-y-3">
              {filteredOrders.map((order) => (
                <div
                  key={order.id}
                  onClick={() => setSelectedOrder(order)}
                  className="bg-white border border-slate-200 rounded-xl p-4 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="font-mono font-bold text-xs text-[#021d3a]">
                        {order.id} · {order.timestamp}
                      </div>
                      <h3 className="font-bold text-base text-slate-900 mt-0.5">
                        {order.name}
                      </h3>
                    </div>
                    <div className="text-right">
                      <div className="font-mono font-extrabold text-sm text-[#021d3a]">
                        {order.totalAmount}
                      </div>
                      <div className="text-[11px] text-slate-500">{order.packageTitle}</div>
                    </div>
                  </div>

                  <div className="text-xs text-slate-700 space-y-1">
                    <div className="font-semibold">
                      {order.state} · {order.city}
                    </div>
                    <div className="text-slate-600">{order.address}</div>
                  </div>

                  <div
                    className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-center gap-3 text-xs font-semibold">
                      <a
                        href={`tel:${order.phone}`}
                        className="text-[#021d3a] inline-flex items-center gap-1"
                      >
                        <Phone className="w-3.5 h-3.5" /> {order.phone}
                      </a>
                      <a
                        href={normalizeWhatsappUrl(order.whatsapp || order.phone, order)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-emerald-700 inline-flex items-center gap-1"
                      >
                        <MessageSquare className="w-3.5 h-3.5" /> Chat
                      </a>
                    </div>

                    <select
                      value={order.status}
                      disabled={updatingId === order.id}
                      onChange={(e) =>
                        handleStatusChange(order, e.target.value as OrderStatus)
                      }
                      aria-label={`Status for ${order.id}`}
                      className={`px-2.5 py-1.5 rounded-md border text-xs font-semibold cursor-pointer ${
                        STATUS_STYLE[order.status] || 'bg-slate-50 text-slate-700 border-slate-200'
                      }`}
                    >
                      {ORDER_STATUS_OPTIONS.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </main>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            className="w-full max-w-lg bg-white border border-slate-200 rounded-2xl p-6 space-y-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <p className="font-mono text-xs font-bold text-slate-500">
                  {selectedOrder.id} · {selectedOrder.timestamp}
                </p>
                <h2 className="text-xl font-extrabold text-[#021d3a] mt-0.5">
                  {selectedOrder.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                aria-label="Close order details"
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-xs text-slate-500">Phone</p>
                <p className="font-mono font-semibold text-slate-900">{selectedOrder.phone}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">WhatsApp</p>
                <p className="font-mono font-semibold text-slate-900">
                  {selectedOrder.whatsapp || selectedOrder.phone}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">State</p>
                <p className="font-semibold text-slate-900">{selectedOrder.state}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">City / Town</p>
                <p className="font-semibold text-slate-900">{selectedOrder.city}</p>
              </div>
              <div className="col-span-2">
                <p className="text-xs text-slate-500">Street Delivery Address</p>
                <p className="font-medium text-slate-900 mt-0.5">{selectedOrder.address}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Package</p>
                <p className="font-semibold text-slate-900">
                  {selectedOrder.packageTitle} ({selectedOrder.quantity} qty)
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Total Payable</p>
                <p className="font-mono font-extrabold text-lg text-[#021d3a]">
                  {selectedOrder.totalAmount}
                </p>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <a
                  href={`tel:${selectedOrder.phone}`}
                  className="px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-[#021d3a] text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5" /> Call Customer
                </a>
                <a
                  href={normalizeWhatsappUrl(
                    selectedOrder.whatsapp || selectedOrder.phone,
                    selectedOrder
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5" /> WhatsApp
                </a>
              </div>

              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-slate-400" />
                <select
                  value={selectedOrder.status}
                  disabled={updatingId === selectedOrder.id}
                  onChange={(e) =>
                    handleStatusChange(selectedOrder, e.target.value as OrderStatus)
                  }
                  className={`px-3 py-2 rounded-lg border text-xs font-bold cursor-pointer ${
                    STATUS_STYLE[selectedOrder.status] || 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  {ORDER_STATUS_OPTIONS.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
