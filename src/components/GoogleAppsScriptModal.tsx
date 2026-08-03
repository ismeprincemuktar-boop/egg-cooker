import React, { useState, useEffect } from 'react';
import { ContactSettings, OrderRecord } from '../types';
import { X, Copy, Check, Database, RefreshCw, Settings, Save, ListFilter, FileCode } from 'lucide-react';

interface GoogleAppsScriptModalProps {
  isOpen: boolean;
  onClose: () => void;
  contact: ContactSettings;
  onUpdateContact: (settings: ContactSettings) => void;
}

export const GoogleAppsScriptModal: React.FC<GoogleAppsScriptModalProps> = ({
  isOpen,
  onClose,
  contact,
  onUpdateContact,
}) => {
  const [activeTab, setActiveTab] = useState<'script' | 'orders' | 'settings'>('script');
  const [copied, setCopied] = useState<boolean>(false);
  const [scriptCode, setScriptCode] = useState<string>('');
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [loadingOrders, setLoadingOrders] = useState<boolean>(false);

  const [tempContact, setTempContact] = useState<ContactSettings>(contact);

  useEffect(() => {
    setTempContact(contact);
  }, [contact]);

  useEffect(() => {
    if (isOpen) {
      fetchScriptCode();
      fetchOrders();
    }
  }, [isOpen]);

  const fetchScriptCode = async () => {
    try {
      const res = await fetch('/api/apps-script-code');
      const text = await res.text();
      setScriptCode(text);
    } catch (err) {
      console.error('Failed to load Apps Script code:', err);
    }
  };

  const fetchOrders = async () => {
    setLoadingOrders(true);
    try {
      const res = await fetch('/api/orders');
      const data = await res.json();
      if (data.orders) {
        setOrders(data.orders);
      }
    } catch (err) {
      console.error('Failed to load orders:', err);
    } finally {
      setLoadingOrders(false);
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(scriptCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveSettings = () => {
    onUpdateContact(tempContact);
    alert('Contact & Webhook Settings updated successfully!');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-fadeIn">
      <div className="w-full max-w-4xl bg-white border border-stone-200 rounded-3xl text-stone-900 shadow-2xl flex flex-col max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="p-5 border-b border-stone-200 flex items-center justify-between bg-stone-50">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-amber-100 border border-amber-300 text-amber-900 flex items-center justify-center">
              <Database className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-stone-950">
                Google Sheets Integration & Orders Admin
              </h3>
              <p className="text-[11px] text-stone-600">
                Automatic order logging, Google Apps Script backend generator & settings
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-stone-100 text-stone-500 hover:text-stone-900"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-stone-200 bg-stone-50/50 px-4 gap-2 pt-2">
          <button
            onClick={() => setActiveTab('script')}
            className={`px-4 py-2.5 rounded-t-xl font-bold text-xs flex items-center gap-2 border-b-2 transition-colors ${
              activeTab === 'script'
                ? 'border-amber-600 text-amber-900 bg-white'
                : 'border-transparent text-stone-600 hover:text-stone-900'
            }`}
          >
            <FileCode className="w-4 h-4" /> Google Apps Script Code
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`px-4 py-2.5 rounded-t-xl font-bold text-xs flex items-center gap-2 border-b-2 transition-colors ${
              activeTab === 'orders'
                ? 'border-amber-600 text-amber-900 bg-white'
                : 'border-transparent text-stone-600 hover:text-stone-900'
            }`}
          >
            <ListFilter className="w-4 h-4" /> Live Orders ({orders.length})
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`px-4 py-2.5 rounded-t-xl font-bold text-xs flex items-center gap-2 border-b-2 transition-colors ${
              activeTab === 'settings'
                ? 'border-amber-600 text-amber-900 bg-white'
                : 'border-transparent text-stone-600 hover:text-stone-900'
            }`}
          >
            <Settings className="w-4 h-4" /> Business Contact Settings
          </button>
        </div>

        {/* Tab Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6 bg-white">
          {/* TAB 1: Google Apps Script Code */}
          {activeTab === 'script' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 text-xs text-stone-800 space-y-2">
                <h4 className="font-bold text-sm text-amber-900 flex items-center gap-1.5">
                  <Database className="w-4 h-4" /> Quick Google Sheets Setup Instructions:
                </h4>
                <ol className="list-decimal pl-5 space-y-1 text-stone-700">
                  <li>Create a new blank Google Sheet on your Google Drive.</li>
                  <li>In Google Sheets menu, click <strong>Extensions &gt; Apps Script</strong>.</li>
                  <li>Delete any code inside <code>Code.gs</code>, paste the code below, and click Save.</li>
                  <li>Click <strong>Deploy &gt; New deployment</strong>. Select type: <strong>Web app</strong>.</li>
                  <li>Set "Execute as": <strong>Me</strong>. Set "Who has access": <strong>Anyone</strong>.</li>
                  <li>Click <strong>Deploy</strong>, copy your Web App URL, and paste it under the Settings tab!</li>
                </ol>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-stone-600 uppercase tracking-wider">
                  Generated Code.gs Code:
                </span>
                <button
                  onClick={handleCopyCode}
                  className="px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs flex items-center gap-1.5 shadow-sm"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'COPIED TO CLIPBOARD!' : 'COPY CODE'}
                </button>
              </div>

              <pre className="p-4 rounded-2xl bg-stone-900 border border-stone-800 text-xs font-mono text-stone-100 overflow-x-auto max-h-72 select-all leading-relaxed">
                {scriptCode}
              </pre>
            </div>
          )}

          {/* TAB 2: Live Orders List */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-sm text-stone-950">Submitted Customer Orders ({orders.length})</h4>
                <button
                  onClick={fetchOrders}
                  disabled={loadingOrders}
                  className="px-3 py-1.5 rounded-xl bg-stone-100 border border-stone-300 text-xs text-stone-700 hover:text-stone-950 flex items-center gap-1.5"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loadingOrders ? 'animate-spin' : ''}`} /> Refresh
                </button>
              </div>

              {orders.length > 0 ? (
                <div className="overflow-x-auto rounded-2xl border border-stone-200">
                  <table className="w-full text-left text-xs text-stone-700">
                    <thead className="bg-stone-100 text-stone-600 uppercase font-mono text-[10px]">
                      <tr>
                        <th className="p-3">Order ID</th>
                        <th className="p-3">Timestamp</th>
                        <th className="p-3">Name</th>
                        <th className="p-3">Phone / WA</th>
                        <th className="p-3">State / City</th>
                        <th className="p-3">Address</th>
                        <th className="p-3">Package / Total</th>
                        <th className="p-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-200">
                      {orders.map((ord) => (
                        <tr key={ord.id} className="hover:bg-stone-50">
                          <td className="p-3 font-mono font-bold text-amber-800">{ord.id}</td>
                          <td className="p-3 text-[11px] text-stone-500">{ord.timestamp}</td>
                          <td className="p-3 font-bold text-stone-950">{ord.name}</td>
                          <td className="p-3">{ord.phone}</td>
                          <td className="p-3">{ord.city}, {ord.state}</td>
                          <td className="p-3 max-w-xs truncate">{ord.address}</td>
                          <td className="p-3 font-mono text-amber-900">
                            {ord.packageTitle} ({ord.totalAmount})
                            {ord.orderBump && <span className="block text-[9px] text-emerald-600">+Bump</span>}
                          </td>
                          <td className="p-3">
                            <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300 font-bold text-[10px]">
                              {ord.status || 'Pending'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-8 text-center text-stone-600 text-xs bg-stone-50 rounded-2xl border border-stone-200 space-y-2">
                  <p>No customer orders placed yet during this session.</p>
                  <p className="text-stone-500">Submit a test order from the landing page checkout form!</p>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: Business Settings */}
          {activeTab === 'settings' && (
            <div className="space-y-4 max-w-xl mx-auto">
              <h4 className="font-bold text-sm text-stone-950">Customize Business Details & Webhook</h4>

              <div>
                <label className="text-xs font-semibold text-stone-700 block mb-1">Business Name</label>
                <input
                  type="text"
                  value={tempContact.businessName}
                  onChange={(e) => setTempContact({ ...tempContact, businessName: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-sm text-stone-900"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-stone-700 block mb-1">Phone Number</label>
                <input
                  type="text"
                  value={tempContact.phone}
                  onChange={(e) => setTempContact({ ...tempContact, phone: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-sm text-stone-900"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-stone-700 block mb-1">WhatsApp Number</label>
                <input
                  type="text"
                  value={tempContact.whatsapp}
                  onChange={(e) => setTempContact({ ...tempContact, whatsapp: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-sm text-stone-900"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-stone-700 block mb-1">
                  Google Apps Script Web App URL (Optional Webhook)
                </label>
                <input
                  type="url"
                  value={tempContact.googleSheetsWebhookUrl}
                  onChange={(e) => setTempContact({ ...tempContact, googleSheetsWebhookUrl: e.target.value })}
                  placeholder="https://script.google.com/macros/s/.../exec"
                  className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-sm text-stone-900 font-mono text-xs"
                />
              </div>

              <button
                onClick={handleSaveSettings}
                className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-extrabold text-xs flex items-center justify-center gap-2 shadow-md"
              >
                <Save className="w-4 h-4" /> Save Business Settings
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
