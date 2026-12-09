import React, { useState, useEffect, useRef } from 'react';
import { PRICING_PACKAGES, NIGERIAN_STATES } from '../data/landingData';
import { OrderFormData, PricingPackage, ContactSettings, OrderRecord } from '../types';
import { ShoppingCart, Lock, AlertCircle, X, CheckCircle2, MessageSquare } from 'lucide-react';

interface OrderFormSectionProps {
  contact: ContactSettings;
  selectedPackage: PricingPackage;
  onSelectPackage: (pkg: PricingPackage) => void;
  onOrderSuccess: (record: OrderRecord) => void;
}

export const OrderFormSection: React.FC<OrderFormSectionProps> = ({
  contact,
  selectedPackage,
  onSelectPackage,
  onOrderSuccess,
}) => {
  const isSubmittingRef = useRef<boolean>(false);

  const [formData, setFormData] = useState<OrderFormData>({
    fullName: '',
    phone: '',
    whatsapp: '',
    email: '',
    deliveryAddress: '',
    state: 'Lagos',
    city: '',
    selectedPackageId: selectedPackage.id,
    quantity: selectedPackage.quantity,
    includeOrderBump: false,
  });

  const [loading, setLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);
  const [lastOrderRecord, setLastOrderRecord] = useState<OrderRecord | null>(null);

  const getWhatsAppUrl = (record: OrderRecord) => {
    let phone = '07025669554'.replace(/[^0-9]/g, '');
    if (phone.startsWith('0')) {
      phone = '234' + phone.slice(1);
    }

    const text =
      `Hello! I just placed an order on your website.\n\n` +
      `📦 *ORDER DETAILS*\n` +
      `• *Order Ref:* ${record.id}\n` +
      `• *Name:* ${record.name}\n` +
      `• *Phone:* ${record.phone}\n` +
      `• *Delivery Address:* ${record.address}, ${record.city}, ${record.state}\n` +
      `• *Package:* ${record.packageTitle} (${record.quantity} ${record.quantity === 1 ? 'Unit' : 'Units'})\n` +
      `• *Total Payable:* ${record.totalAmount}\n\n` +
      `Please confirm my order for immediate dispatch. Thank you!`;

    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  };

  // Track Purchase Event when Thank You Modal is shown
  useEffect(() => {
    if (showSuccessModal && lastOrderRecord) {
      const numericAmount = parseFloat(lastOrderRecord.totalAmount.replace(/[^0-9.]/g, '')) || 0;

      // Meta / Facebook Pixel Purchase Event
      if (typeof (window as any).fbq === 'function') {
        (window as any).fbq(
          'track',
          'Purchase',
          {
            value: numericAmount,
            currency: 'NGN',
            content_name: lastOrderRecord.packageTitle,
            content_type: 'product',
            order_id: lastOrderRecord.id,
          },
          { eventID: lastOrderRecord.id }
        );
      }

      // Google Analytics (GTag) Purchase Event
      if (typeof (window as any).gtag === 'function') {
        (window as any).gtag('event', 'purchase', {
          transaction_id: lastOrderRecord.id,
          value: numericAmount,
          currency: 'NGN',
          items: [{ item_name: lastOrderRecord.packageTitle, quantity: lastOrderRecord.quantity }],
        });
      }

      // Google Tag Manager (DataLayer) Purchase Event
      if (Array.isArray((window as any).dataLayer)) {
        (window as any).dataLayer.push({
          event: 'purchase',
          ecommerce: {
            transaction_id: lastOrderRecord.id,
            value: numericAmount,
            currency: 'NGN',
            items: [{ item_name: lastOrderRecord.packageTitle, quantity: lastOrderRecord.quantity }],
          },
        });
      }

      console.log('Purchase tracked on Thank You Page for order:', lastOrderRecord.id);
    }
  }, [showSuccessModal, lastOrderRecord]);

  // Sync package selection changes
  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      selectedPackageId: selectedPackage.id,
      quantity: selectedPackage.quantity,
    }));
  }, [selectedPackage]);

  const totalPrice = selectedPackage.offerPrice;

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Prevent duplicate submission immediately using ref and loading state
    if (isSubmittingRef.current || loading) {
      return;
    }

    // Lock submission flag synchronously before any state batching or async calls
    isSubmittingRef.current = true;
    setErrorMessage(null);

    // 2. Validate required fields
    if (!formData.fullName.trim()) {
      setErrorMessage('Please enter your Full Name.');
      isSubmittingRef.current = false;
      return;
    }
    if (!formData.phone.trim() || formData.phone.trim().length < 9) {
      setErrorMessage('Please enter a valid Phone Number.');
      isSubmittingRef.current = false;
      return;
    }
    if (!formData.deliveryAddress.trim()) {
      setErrorMessage('Please enter your complete Delivery Address.');
      isSubmittingRef.current = false;
      return;
    }
    if (!formData.city.trim()) {
      setErrorMessage('Please enter your City or Town.');
      isSubmittingRef.current = false;
      return;
    }

    // 3. Set loading UI state
    setLoading(true);

    // Track Form Submission button click with Meta Pixel
    if (typeof (window as any).fbq === 'function') {
      try {
        (window as any).fbq('track', 'Lead', {
          content_name: selectedPackage.title,
          value: totalPrice,
          currency: 'NGN',
        });
        (window as any).fbq('track', 'InitiateCheckout', {
          content_name: selectedPackage.title,
          value: totalPrice,
          currency: 'NGN',
          num_items: formData.quantity,
        });
      } catch (e) {
        console.warn('Meta Pixel form submit tracking error:', e);
      }
    }

    try {
      const totalAmountStr = `₦${totalPrice.toLocaleString()}`;
      const defaultWebhook = 'https://script.google.com/macros/s/AKfycbxtFANd2yyGhOfXHXxh65A-DozAp70xedoWjsVPDuVlIIigaYSx9vOogxgQFidRmXdB/exec';
      const webhookUrl = contact.googleSheetsWebhookUrl || defaultWebhook;

      const orderId = 'EGG-' + Math.floor(100000 + Math.random() * 900000);
      const timestamp = new Date().toLocaleString('en-GB', {
        timeZone: 'Africa/Lagos',
        dateStyle: 'medium',
        timeStyle: 'short',
      }) + ' (WAT)';

      const payload = {
        id: orderId,
        timestamp: timestamp,
        name: formData.fullName.trim(),
        phone: formData.phone.trim(),
        whatsapp: formData.whatsapp.trim() || formData.phone.trim(),
        email: formData.email.trim(),
        address: formData.deliveryAddress.trim(),
        state: formData.state,
        city: formData.city.trim(),
        quantity: formData.quantity,
        packageTitle: selectedPackage.title,
        totalAmount: totalAmountStr,
        orderBump: false,
        orderBumpItem: '',
        webhookUrl: webhookUrl,
      };

      let orderRecord: OrderRecord | null = null;

      try {
        const res = await fetch('/api/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });

        if (res.ok) {
          const result = await res.json();
          if (result.success && result.order) {
            orderRecord = result.order;
          }
        }
      } catch (apiErr) {
        console.warn('API route call error, triggering direct client sync fallback:', apiErr);
      }

      // If server API route was unreachable or failed, fallback to direct client-side Google Sheets post
      if (!orderRecord) {
        if (webhookUrl && webhookUrl.startsWith('http')) {
          try {
            const queryParams = new URLSearchParams({
              orderId: payload.id,
              timestamp: payload.timestamp,
              name: payload.name,
              phone: payload.phone,
              whatsapp: payload.whatsapp,
              email: payload.email,
              state: payload.state,
              city: payload.city,
              address: payload.address,
              quantity: String(payload.quantity),
              packageTitle: payload.packageTitle,
              totalAmount: payload.totalAmount,
              orderBump: 'No',
              status: 'Pending',
            }).toString();

            const fallbackUrl = webhookUrl.includes('?')
              ? `${webhookUrl}&${queryParams}`
              : `${webhookUrl}?${queryParams}`;

            fetch(fallbackUrl, {
              method: 'POST',
              mode: 'no-cors',
              headers: { 'Content-Type': 'text/plain;charset=utf-8' },
              body: JSON.stringify({
                orderId: payload.id,
                timestamp: payload.timestamp,
                name: payload.name,
                phone: payload.phone,
                whatsapp: payload.whatsapp,
                email: payload.email,
                state: payload.state,
                city: payload.city,
                address: payload.address,
                quantity: payload.quantity,
                packageTitle: payload.packageTitle,
                totalAmount: payload.totalAmount,
                orderBump: 'No',
                status: 'Pending',
              }),
            }).catch((e) => console.warn('Direct client fallback post warning:', e));
          } catch (e) {
            console.warn('Direct client fallback fetch error:', e);
          }
        }

        orderRecord = {
          id: payload.id,
          timestamp: payload.timestamp,
          name: payload.name,
          phone: payload.phone,
          whatsapp: payload.whatsapp,
          email: payload.email,
          address: payload.address,
          state: payload.state,
          city: payload.city,
          quantity: payload.quantity,
          packageTitle: payload.packageTitle,
          totalAmount: payload.totalAmount,
          orderBump: false,
          orderBumpItem: '',
          status: 'Pending',
        };
      }

      // Successfully process order
      setLastOrderRecord(orderRecord);
      onOrderSuccess(orderRecord);
      setShowSuccessModal(true);

      // Reset form input fields
      setFormData({
        fullName: '',
        phone: '',
        whatsapp: '',
        email: '',
        deliveryAddress: '',
        state: 'Lagos',
        city: '',
        selectedPackageId: PRICING_PACKAGES[0].id,
        quantity: 1,
        includeOrderBump: false,
      });
    } catch (err) {
      console.error('Unexpected order submission error:', err);
      setErrorMessage('Failed to place order. Please check your details and try again.');
    } finally {
      isSubmittingRef.current = false;
      setLoading(false);
    }
  };

  return (
    <section id="order-form-section" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white text-slate-900 relative">
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Section Header */}
        <div className="text-center space-y-3">
          <h2 className="text-3xl sm:text-5xl font-black uppercase text-[#021d3a] tracking-tight leading-tight">
            PLACE YOUR ORDER NOW — PAY ON DELIVERY
          </h2>

          <p className="text-slate-600 text-lg sm:text-2xl max-w-2xl mx-auto font-medium">
            Fill in your delivery details below. You only pay when your package arrives.
          </p>
        </div>

        {/* Order Form Card */}
        <div className="p-6 sm:p-10 rounded-3xl bg-[#021d3a] text-white border-4 border-[#f8e71c] shadow-2xl relative">
          <form onSubmit={handleSubmitOrder} className="space-y-6">
            {/* Step 1: Package Selection Summary */}
            <div className="space-y-3 p-4 rounded-2xl bg-[#062b52] border border-white/15">
              <label className="text-xs font-bold uppercase tracking-wider text-[#f8e71c] block">
                1. Select Package
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {PRICING_PACKAGES.map((pkg) => (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => onSelectPackage(pkg)}
                    className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                      selectedPackage.id === pkg.id
                        ? 'bg-[#f8e71c] border-[#f8e71c] text-slate-950 font-bold shadow-md'
                        : 'bg-[#021d3a] border-white/20 text-white hover:border-[#f8e71c]/60'
                    }`}
                  >
                    <div className="text-xs font-bold">{pkg.title}</div>
                    <div
                      className={`text-sm font-black font-mono mt-0.5 ${
                        selectedPackage.id === pkg.id ? 'text-slate-950' : 'text-[#f8e71c]'
                      }`}
                    >
                      ₦{pkg.offerPrice.toLocaleString()}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Error banner */}
            {errorMessage && (
              <div className="p-4 rounded-2xl bg-red-50 border border-red-300 text-red-800 text-xs font-bold flex items-center gap-2 shadow-sm">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Step 2: Customer Delivery Details */}
            <div className="space-y-4">
              <label className="text-xs font-bold uppercase tracking-wider text-[#f8e71c] block">
                2. Enter Your Delivery Details
              </label>

              {/* Full Name */}
              <div>
                <label className="text-xs font-semibold text-white/90 block mb-1.5">
                  Full Name <span className="text-[#f8e71c]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="e.g. Chukwuma Adebayo"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#f8e71c]"
                />
              </div>

              {/* Phone & WhatsApp */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-white/90 block mb-1.5">
                    Phone Number <span className="text-[#f8e71c]">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="08012345678"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#f8e71c]"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-white/90 block mb-1.5">
                    WhatsApp Number (Optional)
                  </label>
                  <input
                    type="tel"
                    value={formData.whatsapp}
                    onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                    placeholder="08012345678"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#f8e71c]"
                  />
                </div>
              </div>

              {/* Email (Optional) */}
              <div>
                <label className="text-xs font-semibold text-white/90 block mb-1.5">
                  Email Address (Optional)
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="yourname@gmail.com"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#f8e71c]"
                />
              </div>

              {/* State & City */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-white/90 block mb-1.5">
                    Delivery State <span className="text-[#f8e71c]">*</span>
                  </label>
                  <select
                    required
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#f8e71c] cursor-pointer"
                  >
                    {NIGERIAN_STATES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-white/90 block mb-1.5">
                    City / Town / Area <span className="text-[#f8e71c]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="e.g. Lekki Phase 1 / Garki"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#f8e71c]"
                  />
                </div>
              </div>

              {/* Full Address */}
              <div>
                <label className="text-xs font-semibold text-white/90 block mb-1.5">
                  Full Street Delivery Address <span className="text-[#f8e71c]">*</span>
                </label>
                <textarea
                  required
                  rows={2}
                  value={formData.deliveryAddress}
                  onChange={(e) => setFormData({ ...formData, deliveryAddress: e.target.value })}
                  placeholder="House number, Street name, Landmark..."
                  className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#f8e71c]"
                />
              </div>
            </div>

            {/* Total Order Summary Box */}
            <div className="p-4 rounded-2xl bg-[#062b52] border border-[#f8e71c]/40 flex items-center justify-between">
              <div>
                <p className="text-xs text-white/80 font-medium">Total Payable On Delivery:</p>
                <p className="text-2xl sm:text-3xl font-black font-mono text-[#f8e71c]">
                  ₦{totalPrice.toLocaleString()}
                </p>
              </div>

              <div className="text-right text-xs space-y-1">
                <span className="text-[#f8e71c] font-extrabold block">
                  FREE Delivery Nationwide
                </span>
                <span className="text-xs text-white/75 block">No Hidden Fees</span>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 sm:py-5 px-6 rounded-full bg-[#f8e71c] hover:bg-[#fef08a] text-slate-950 font-black text-lg sm:text-xl shadow-[0_12px_32px_rgba(248,231,28,0.3)] active:scale-95 transition-all flex flex-col items-center justify-center disabled:opacity-50 cursor-pointer"
            >
              {loading ? (
                <div className="w-6 h-6 border-3 border-slate-950 border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span className="flex items-center justify-center gap-2.5 leading-none">
                    <ShoppingCart className="w-6 h-6 fill-slate-950" />
                    <span>Complete Order Now!</span>
                  </span>
                  <span className="text-xs font-semibold text-slate-900 mt-1">
                    Payment on Delivery
                  </span>
                </>
              )}
            </button>

            {/* Security Guarantee Note */}
            <div className="flex items-center justify-center gap-2 text-xs text-white/80 pt-1">
              <Lock className="w-4 h-4 text-[#f8e71c]" />
              <span>100% Secure · Pay Cash or Bank Transfer Upon Delivery</span>
            </div>
          </form>
        </div>
      </div>

      {/* SUCCESS POPUP MODAL */}
      {showSuccessModal && lastOrderRecord && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
          <div className="w-full max-w-lg bg-white border-4 border-[#021d3a] rounded-3xl p-6 sm:p-8 text-slate-900 shadow-2xl relative text-center space-y-6">
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setShowSuccessModal(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 text-slate-500 hover:text-slate-900 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Success Icon */}
            <div className="w-20 h-20 mx-auto rounded-full bg-emerald-100 border-2 border-emerald-400 flex items-center justify-center text-emerald-600 shadow-inner">
              <CheckCircle2 className="w-12 h-12" />
            </div>

            {/* Confirmation Copy */}
            <div className="space-y-2">
              <h3 className="text-2xl sm:text-3xl font-black text-[#021d3a]">
                Order Confirmed!
              </h3>
              <p className="text-lg font-bold text-slate-950">
                Thank you for your purchase.
              </p>
              <p className="text-sm text-slate-600">
                Your order has been logged successfully. Our representative will contact you shortly via phone / WhatsApp to confirm dispatch.
              </p>
            </div>

            {/* Order Details Card */}
            <div className="p-4 rounded-2xl bg-[#f4f7fb] border border-slate-200 text-left text-xs space-y-2 font-mono">
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="text-slate-500">Order Reference ID:</span>
                <span className="font-bold text-[#021d3a]">{lastOrderRecord.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Customer Name:</span>
                <span className="text-slate-900 font-sans">{lastOrderRecord.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Phone Number:</span>
                <span className="text-slate-900">{lastOrderRecord.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Delivery State & City:</span>
                <span className="text-slate-900 font-sans">{lastOrderRecord.city}, {lastOrderRecord.state}</span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-2 font-bold text-sm font-sans">
                <span className="text-slate-700">Total Payable:</span>
                <span className="text-[#021d3a]">{lastOrderRecord.totalAmount}</span>
              </div>
            </div>

            <div className="pt-1">
              <a
                href={getWhatsAppUrl(lastOrderRecord)}
                className="w-full py-4 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-black text-sm tracking-wide shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-2 transform active:scale-95 transition-all"
              >
                <MessageSquare className="w-5 h-5 fill-white" />
                <span>Track Your Order via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
