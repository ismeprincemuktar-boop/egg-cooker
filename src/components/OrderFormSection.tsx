import React, { useState, useEffect } from 'react';
import { PRICING_PACKAGES, NIGERIAN_STATES } from '../data/landingData';
import { OrderFormData, PricingPackage, ContactSettings, OrderRecord } from '../types';
import { ShoppingBag, Lock, Truck, AlertCircle, X, CheckCircle2, MessageSquare } from 'lucide-react';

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
  const [redirectCountdown, setRedirectCountdown] = useState<number>(3);

  const getWhatsAppUrl = (record: OrderRecord) => {
    let phone = '07013668167'.replace(/[^0-9]/g, '');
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
      `• *Package:* ${record.packageTitle}\n` +
      `• *Total Payable:* ${record.totalAmount}\n\n` +
      `Please confirm my order for immediate dispatch. Thank you!`;

    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  };

  useEffect(() => {
    let interval: any;
    if (showSuccessModal && lastOrderRecord) {
      setRedirectCountdown(3);
      const url = getWhatsAppUrl(lastOrderRecord);

      interval = setInterval(() => {
        setRedirectCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            window.location.href = url;
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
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
    setErrorMessage(null);

    if (!formData.fullName.trim()) {
      setErrorMessage('Please enter your Full Name.');
      return;
    }
    if (!formData.phone.trim() || formData.phone.trim().length < 9) {
      setErrorMessage('Please enter a valid Phone Number.');
      return;
    }
    if (!formData.deliveryAddress.trim()) {
      setErrorMessage('Please enter your complete Delivery Address.');
      return;
    }
    if (!formData.city.trim()) {
      setErrorMessage('Please enter your City or Town.');
      return;
    }

    setLoading(true);

    // Track Facebook Pixel Purchase event
    if (typeof window !== 'undefined' && (window as any).fbq) {
      try {
        (window as any).fbq('track', 'Purchase', {
          value: totalPrice,
          currency: 'NGN',
          content_name: selectedPackage.title,
        });
      } catch (e) {
        console.error('FB Pixel purchase tracking error:', e);
      }
    }

    try {
      const totalAmountStr = `₦${totalPrice.toLocaleString()}`;
      const defaultWebhook = 'https://script.google.com/macros/s/AKfycbxtFANd2yyGhOfXHXxh65A-DozAp70xedoWjsVPDuVlIIigaYSx9vOogxgQFidRmXdB/exec';
      const webhookUrl = contact.googleSheetsWebhookUrl || defaultWebhook;

      const payload = {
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

      // Direct client-side post to Google Apps Script Webhook (no-cors)
      // This guarantees mobile browsers send data directly to Google Sheets even on slow 3G/4G networks
      try {
        fetch(webhookUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            orderId: 'EGG-' + Math.floor(100000 + Math.random() * 900000),
            timestamp: new Date().toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' }) + ' (WAT)',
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
        }).catch((e) => console.warn('Direct mobile client Google Sheets sync warning:', e));
      } catch (err) {
        console.warn('Direct mobile sync fetch error:', err);
      }

      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = await res.json();

      if (result.success && result.order) {
        setLastOrderRecord(result.order);
        onOrderSuccess(result.order);
        setShowSuccessModal(true);

        // Reset form input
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
      } else {
        setErrorMessage(result.message || 'Failed to place order. Please try again or contact us via WhatsApp.');
      }
    } catch (err) {
      console.error('Order submission error:', err);
      // Fallback local order creation if offline
      const fallbackId = 'EGG-' + Math.floor(100000 + Math.random() * 900000);
      const fallbackRecord: OrderRecord = {
        id: fallbackId,
        timestamp: new Date().toLocaleString(),
        name: formData.fullName,
        phone: formData.phone,
        whatsapp: formData.whatsapp || formData.phone,
        email: formData.email,
        address: formData.deliveryAddress,
        state: formData.state,
        city: formData.city,
        quantity: formData.quantity,
        packageTitle: selectedPackage.title,
        totalAmount: `₦${totalPrice.toLocaleString()}`,
        orderBump: false,
        orderBumpItem: '',
        status: 'Pending',
      };
      setLastOrderRecord(fallbackRecord);
      onOrderSuccess(fallbackRecord);
      setShowSuccessModal(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="order-form-section" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-amber-50/40 border-b border-amber-200/50 text-slate-900 relative">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Section Header */}
        <div className="text-center space-y-3">
          <h2 className="text-4xl sm:text-6xl font-black text-slate-900 tracking-tight leading-tight">
            Place Your Order Now —{' '}
            <span className="bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 bg-clip-text text-transparent">
              Pay On Delivery
            </span>
          </h2>

          <p className="text-slate-700 text-lg sm:text-2xl max-w-2xl mx-auto font-semibold">
            Fill in your delivery details below. You only pay when your package arrives!
          </p>
        </div>

        {/* Order Form Card */}
        <div className="p-6 sm:p-10 rounded-3xl bg-white border-2 border-amber-400 shadow-xl relative">
          <form onSubmit={handleSubmitOrder} className="space-y-6">
            {/* Step 1: Package Selection Summary */}
            <div className="space-y-3 p-4 rounded-2xl bg-amber-50/50 border border-amber-200">
              <label className="text-xs font-bold uppercase tracking-wider text-amber-900 block">
                1. Select Package
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {PRICING_PACKAGES.map((pkg) => (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => onSelectPackage(pkg)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      selectedPackage.id === pkg.id
                        ? 'bg-amber-500/20 border-amber-500 text-amber-950 font-semibold shadow-sm'
                        : 'bg-white border-stone-200 text-stone-700 hover:border-stone-300'
                    }`}
                  >
                    <div className="text-xs font-bold">{pkg.title}</div>
                    <div className="text-sm font-black font-mono text-amber-700">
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
              <label className="text-xs font-bold uppercase tracking-wider text-amber-900 block">
                2. Enter Your Delivery Details
              </label>

              {/* Full Name */}
              <div>
                <label className="text-xs font-semibold text-stone-700 block mb-1">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="e.g. Chukwuma Adebayo"
                  className="w-full px-4 py-3 rounded-xl bg-stone-50 border border-stone-300 text-stone-900 placeholder-stone-400 text-sm focus:outline-none focus:border-amber-500"
                />
              </div>

              {/* Phone & WhatsApp */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-stone-700 block mb-1">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="08012345678"
                    className="w-full px-4 py-3 rounded-xl bg-stone-50 border border-stone-300 text-stone-900 placeholder-stone-400 text-sm focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-stone-700 block mb-1">
                    WhatsApp Number (Optional)
                  </label>
                  <input
                    type="tel"
                    value={formData.whatsapp}
                    onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                    placeholder="08012345678"
                    className="w-full px-4 py-3 rounded-xl bg-stone-50 border border-stone-300 text-stone-900 placeholder-stone-400 text-sm focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              {/* Email (Optional) */}
              <div>
                <label className="text-xs font-semibold text-stone-700 block mb-1">
                  Email Address (Optional)
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="yourname@gmail.com"
                  className="w-full px-4 py-3 rounded-xl bg-stone-50 border border-stone-300 text-stone-900 placeholder-stone-400 text-sm focus:outline-none focus:border-amber-500"
                />
              </div>

              {/* State & City */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-stone-700 block mb-1">
                    Delivery State <span className="text-red-500">*</span>
                  </label>
                  <select
                    required
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-stone-50 border border-stone-300 text-stone-900 text-sm focus:outline-none focus:border-amber-500 cursor-pointer"
                  >
                    {NIGERIAN_STATES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-stone-700 block mb-1">
                    City / Town / Area <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="e.g. Lekki Phase 1 / Garki"
                    className="w-full px-4 py-3 rounded-xl bg-stone-50 border border-stone-300 text-stone-900 placeholder-stone-400 text-sm focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              {/* Full Address */}
              <div>
                <label className="text-xs font-semibold text-stone-700 block mb-1">
                  Full Street Delivery Address <span className="text-red-500">*</span>
                </label>
                <textarea
                  required
                  rows={2}
                  value={formData.deliveryAddress}
                  onChange={(e) => setFormData({ ...formData, deliveryAddress: e.target.value })}
                  placeholder="House number, Street name, Landmark..."
                  className="w-full px-4 py-3 rounded-xl bg-stone-50 border border-stone-300 text-stone-900 placeholder-stone-400 text-sm focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            {/* Total Order Summary Box */}
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 flex items-center justify-between shadow-inner">
              <div>
                <p className="text-xs text-stone-600 font-medium">Total Amount Payable On Delivery:</p>
                <p className="text-2xl font-black font-mono text-amber-800">
                  ₦{totalPrice.toLocaleString()}
                </p>
              </div>

              <div className="text-right text-xs text-stone-700 space-y-1">
                <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 font-bold block">
                  FREE Delivery
                </span>
                <span className="text-[10px] text-stone-500 block">No Hidden Fees</span>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-5 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 hover:from-amber-400 hover:to-orange-400 text-stone-950 font-black text-lg sm:text-xl shadow-lg shadow-amber-500/20 active:scale-98 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
            >
              {loading ? (
                <div className="w-6 h-6 border-3 border-stone-950 border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <ShoppingBag className="w-6 h-6 fill-stone-950" />
                  <span>COMPLETE ORDER NOW — PAY ON DELIVERY</span>
                </>
              )}
            </button>

            {/* Security Guarantee Note */}
            <div className="flex items-center justify-center gap-2 text-xs text-stone-600 pt-2">
              <Lock className="w-4 h-4 text-emerald-600" />
              <span>100% Secure • Pay Cash or Bank Transfer Upon Delivery</span>
            </div>
          </form>
        </div>
      </div>

      {/* SUCCESS POPUP MODAL */}
      {showSuccessModal && lastOrderRecord && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-fadeIn">
          <div className="w-full max-w-lg bg-white border-2 border-amber-400 rounded-3xl p-6 sm:p-8 text-stone-900 shadow-2xl relative text-center space-y-6">
            {/* Close Button */}
            <button
              onClick={() => setShowSuccessModal(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-stone-100 text-stone-500 hover:text-stone-900"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Success Icon */}
            <div className="w-20 h-20 mx-auto rounded-full bg-emerald-100 border-2 border-emerald-400 flex items-center justify-center text-emerald-600 shadow-inner">
              <CheckCircle2 className="w-12 h-12" />
            </div>

            {/* Required Prompt Copy */}
            <div className="space-y-2">
              <h3 className="text-2xl sm:text-3xl font-black text-amber-800">
                Congratulations!
              </h3>
              <p className="text-lg font-bold text-stone-950">
                Your order has been received.
              </p>
              <p className="text-sm text-stone-600">
                We are redirecting you to WhatsApp to confirm your delivery details.
              </p>
            </div>

            {/* Auto Redirect Alert Box */}
            <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-300 text-center space-y-1">
              <p className="text-xs font-bold text-emerald-950 flex items-center justify-center gap-1.5">
                <MessageSquare className="w-4 h-4 fill-emerald-600 text-emerald-600 animate-bounce" />
                <span>Automatically redirecting to WhatsApp in <span className="font-mono text-emerald-900 font-black text-sm">{redirectCountdown}s</span>...</span>
              </p>
              <p className="text-[11px] text-emerald-700">
                Sending order details to <strong>07013668167</strong> for instant confirmation.
              </p>
            </div>

            {/* Order Details Card */}
            <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 text-left text-xs space-y-2 font-mono">
              <div className="flex justify-between border-b border-stone-200 pb-2">
                <span className="text-stone-500">Order Reference ID:</span>
                <span className="font-bold text-amber-800">{lastOrderRecord.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Customer Name:</span>
                <span className="text-stone-900 font-sans">{lastOrderRecord.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Phone Number:</span>
                <span className="text-stone-900">{lastOrderRecord.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Delivery State & City:</span>
                <span className="text-stone-900 font-sans">{lastOrderRecord.city}, {lastOrderRecord.state}</span>
              </div>
              <div className="flex justify-between border-t border-stone-200 pt-2 font-bold text-sm font-sans">
                <span className="text-stone-700">Total Payable:</span>
                <span className="text-amber-800">{lastOrderRecord.totalAmount}</span>
              </div>
            </div>

            <div className="pt-1 space-y-2">
              <a
                href={getWhatsAppUrl(lastOrderRecord)}
                className="w-full py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-sm tracking-wide shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-2 transform active:scale-95 transition-all"
              >
                <MessageSquare className="w-5 h-5 fill-white" />
                <span>Track Your Order via WhatsApp</span>
              </a>

              <button
                onClick={() => setShowSuccessModal(false)}
                className="w-full py-2 rounded-xl text-stone-500 hover:text-stone-800 font-bold text-xs"
              >
                Close Modal
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
