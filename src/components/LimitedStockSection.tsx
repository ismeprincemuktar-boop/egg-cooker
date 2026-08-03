import React, { useState, useEffect } from 'react';
import { Timer, Flame } from 'lucide-react';

export const LimitedStockSection: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<{ minutes: number; seconds: number }>({
    minutes: 14,
    seconds: 45,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { minutes: prev.minutes - 1, seconds: 59 };
        } else {
          return { minutes: 14, seconds: 45 }; // reset cycle
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-6 px-4 sm:px-6 lg:px-8 bg-white border-b border-amber-100 text-slate-900">
      <div className="max-w-4xl mx-auto p-5 sm:p-7 rounded-3xl bg-white border border-amber-300 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Left info */}
          <div className="space-y-2 text-center sm:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 border border-red-200 text-red-800 text-xs font-bold uppercase tracking-widest shadow-sm">
              <Flame className="w-4 h-4 text-red-600" />
              <span>HIGH DEMAND ALERT</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-slate-900">
              Only 17 Units Left From Today's Warehouse Batch
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              Due to viral demand, stock is depleting rapidly. Secure yours now before batch sells out!
            </p>
          </div>

          {/* Countdown timer */}
          <div className="flex items-center gap-3 bg-amber-50 border border-amber-300 px-5 py-3 rounded-2xl font-mono shadow-inner flex-shrink-0">
            <Timer className="w-6 h-6 text-amber-600 animate-pulse" />
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-black text-amber-800">
                {String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}
              </div>
              <p className="text-[10px] text-slate-600 font-sans uppercase tracking-wider font-semibold">
                Offer Expires Soon
              </p>
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-bold text-slate-700">
            <span>Inventory Claimed: 83%</span>
            <span className="text-amber-800">Only 17 Cookers Left</span>
          </div>
          <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden p-0.5 border border-slate-200">
            <div className="h-full rounded-full bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 w-[83%] animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
};
