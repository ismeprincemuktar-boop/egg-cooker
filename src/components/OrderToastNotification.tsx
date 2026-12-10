import React, { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';

interface RecentOrderToast {
  name: string;
  location: string;
  quantity: 1 | 2 | 3;
  timeAgo: string;
}

const SAMPLE_NIGERIAN_ORDERS: RecentOrderToast[] = [
  { name: 'Chinedu O.', location: 'Lekki, Lagos', quantity: 1, timeAgo: 'Just now' },
  { name: 'Amina B.', location: 'Wuse II, Abuja', quantity: 2, timeAgo: '2 mins ago' },
  { name: 'Tunde A.', location: 'Bodija, Oyo', quantity: 1, timeAgo: '4 mins ago' },
  { name: 'Ngozi E.', location: 'GRA, Rivers', quantity: 3, timeAgo: '1 min ago' },
  { name: 'Ibrahim M.', location: 'Nassarawa, Kano', quantity: 2, timeAgo: '3 mins ago' },
  { name: 'Blessing U.', location: 'Ugbowo, Edo', quantity: 1, timeAgo: 'Just now' },
  { name: 'Femi K.', location: 'Ikeja, Lagos', quantity: 2, timeAgo: '5 mins ago' },
  { name: 'Zainab S.', location: 'Barnawa, Kaduna', quantity: 1, timeAgo: '2 mins ago' },
  { name: 'Kelechi N.', location: 'New Haven, Enugu', quantity: 3, timeAgo: '6 mins ago' },
  { name: 'Sadiq A.', location: 'Gwarinpa, FCT - Abuja', quantity: 1, timeAgo: 'Just now' },
  { name: 'Oluwaseun D.', location: 'Abeokuta, Ogun', quantity: 2, timeAgo: '3 mins ago' },
  { name: 'Chiamaka I.', location: 'Awka, Anambra', quantity: 1, timeAgo: '1 min ago' },
];

export const OrderToastNotification: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [atOrderForm, setAtOrderForm] = useState(false);

  // Track if user is currently on the checkout form so toast stays out of the way
  useEffect(() => {
    const checkForm = () => {
      const formEl = document.getElementById('order-form-section');
      if (!formEl) return;
      const rect = formEl.getBoundingClientRect();
      setAtOrderForm(rect.top <= window.innerHeight - 60 && rect.bottom >= 40);
    };

    checkForm();
    window.addEventListener('scroll', checkForm, { passive: true });
    window.addEventListener('resize', checkForm);
    return () => {
      window.removeEventListener('scroll', checkForm);
      window.removeEventListener('resize', checkForm);
    };
  }, []);

  // Show a new order notification every 20 seconds (stays visible ~5.5s, hides ~14.5s)
  useEffect(() => {
    if (dismissed) return;

    let hideTimeout: ReturnType<typeof setTimeout> | null = null;
    let cycleInterval: ReturnType<typeof setInterval> | null = null;

    const triggerToast = (advanceIndex: boolean) => {
      if (advanceIndex) {
        setIndex((prev) => (prev + 1) % SAMPLE_NIGERIAN_ORDERS.length);
      }
      setVisible(true);
      if (hideTimeout) clearTimeout(hideTimeout);
      hideTimeout = setTimeout(() => {
        setVisible(false);
      }, 5500);
    };

    const initialTimer = setTimeout(() => {
      triggerToast(false);
      cycleInterval = setInterval(() => {
        triggerToast(true);
      }, 20000);
    }, 3500);

    return () => {
      clearTimeout(initialTimer);
      if (hideTimeout) clearTimeout(hideTimeout);
      if (cycleInterval) clearInterval(cycleInterval);
    };
  }, [dismissed]);

  if (dismissed) return null;

  const current = SAMPLE_NIGERIAN_ORDERS[index];
  const unitLabel = current.quantity === 1 ? '1 Egg Cooker' : `${current.quantity} Egg Cookers`;
  const shouldShow = visible && !atOrderForm;

  return (
    <div
      aria-live="polite"
      aria-hidden={!shouldShow}
      className={`fixed bottom-20 left-3 sm:left-5 z-35 max-w-[300px] transition-all duration-300 ${
        shouldShow
          ? 'translate-y-0 opacity-100'
          : 'translate-y-4 opacity-0 pointer-events-none'
      }`}
    >
      <div className="bg-white text-slate-900 border-2 border-[#021d3a] rounded-2xl shadow-2xl p-3 pr-8 relative flex items-start gap-2.5">
        <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
          <CheckCircle2 className="w-4.5 h-4.5" />
        </div>

        <div className="min-w-0 text-left leading-snug">
          <p className="text-xs font-extrabold text-[#021d3a] truncate">
            {current.name} · {current.location}
          </p>
          <p className="text-xs text-slate-700 font-medium mt-0.5">
            Just placed an order for <span className="font-bold text-[#021d3a]">{unitLabel}</span>
          </p>
          <p className="text-[10px] text-emerald-700 font-semibold mt-1 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animate-pulse" />
            <span>{current.timeAgo} · Free Delivery · Pay on Delivery</span>
          </p>
        </div>

        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss notification"
          className="absolute top-2 right-2 p-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
