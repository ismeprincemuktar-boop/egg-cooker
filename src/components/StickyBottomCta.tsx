import React, { useEffect, useState } from 'react';
import { ShoppingCart } from 'lucide-react';

interface StickyBottomCtaProps {
  onOrderClick: () => void;
  offerPrice: number;
}

export const StickyBottomCta: React.FC<StickyBottomCtaProps> = ({
  onOrderClick,
  offerPrice,
}) => {
  const [hiddenAtForm, setHiddenAtForm] = useState(false);

  useEffect(() => {
    const checkVisibility = () => {
      const formEl = document.getElementById('order-form-section');
      if (!formEl) return;
      const rect = formEl.getBoundingClientRect();
      // Hide sticky footer as soon as the viewport reaches the form section (and while it is on screen)
      const inOrPastForm = rect.top <= window.innerHeight - 60 && rect.bottom >= 40;
      setHiddenAtForm(inOrPastForm);
    };

    checkVisibility();

    const formEl = document.getElementById('order-form-section');
    let observer: IntersectionObserver | null = null;
    if (formEl && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        () => {
          checkVisibility();
        },
        { threshold: [0, 0.05, 0.1] }
      );
      observer.observe(formEl);
    }

    window.addEventListener('scroll', checkVisibility, { passive: true });
    window.addEventListener('resize', checkVisibility);

    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', checkVisibility);
      window.removeEventListener('resize', checkVisibility);
    };
  }, []);

  return (
    <div
      aria-hidden={hiddenAtForm}
      className={`fixed bottom-0 left-0 right-0 z-40 bg-[#021d3a]/95 backdrop-blur-md border-t border-[#f8e71c]/40 px-4 py-2.5 shadow-2xl transition-all duration-200 ${
        hiddenAtForm
          ? 'translate-y-full opacity-0 pointer-events-none'
          : 'translate-y-0 opacity-100'
      }`}
    >
      <div className="max-w-5xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="min-w-0">
            <div className="text-xs text-white/80 font-semibold truncate">
              Free Delivery · Pay on Delivery
            </div>
            <div className="text-lg sm:text-xl font-black font-mono text-[#f8e71c] leading-tight">
              ₦{offerPrice.toLocaleString()}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onOrderClick}
          tabIndex={hiddenAtForm ? -1 : 0}
          className="px-5 sm:px-7 py-2.5 rounded-full bg-[#f8e71c] hover:bg-[#fef08a] text-slate-950 font-black text-xs sm:text-sm tracking-tight shadow-lg active:scale-95 transition-all flex items-center gap-2 shrink-0 whitespace-nowrap cursor-pointer"
        >
          <ShoppingCart className="w-4 h-4 fill-slate-950" />
          <span>Order Now!</span>
        </button>
      </div>
    </div>
  );
};
