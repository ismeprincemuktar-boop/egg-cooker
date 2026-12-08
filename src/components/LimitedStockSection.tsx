import React, { useState, useEffect } from 'react';
import { Timer } from 'lucide-react';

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
          return { minutes: 14, seconds: 45 };
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-10 px-4 sm:px-6 lg:px-8 bg-[#021d3a] text-white">
      <div className="max-w-4xl mx-auto p-6 sm:p-8 rounded-2xl bg-[#062b52] border-2 border-[#f8e71c] shadow-2xl space-y-5">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center sm:text-left">
            <h3 className="text-2xl sm:text-4xl font-black uppercase text-[#f8e71c]">
              Only 17 Units Left In Today's Batch
            </h3>
            <p className="text-base sm:text-lg text-white/90 font-medium">
              Due to high demand, secure your discounted order before today's stock sells out.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-[#021d3a] border border-[#f8e71c]/50 px-5 py-3 rounded-xl font-mono shrink-0">
            <Timer className="w-6 h-6 text-[#f8e71c]" />
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-black text-[#f8e71c] tabular-nums">
                {String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}
              </div>
              <p className="text-xs text-white/75 font-sans font-semibold">
                Offer Ends Soon
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-xs font-bold text-white/90">
            <span>Inventory Claimed: 83%</span>
            <span className="text-[#f8e71c]">17 Cookers Remaining</span>
          </div>
          <div className="w-full h-3 rounded-full bg-[#021d3a] overflow-hidden p-0.5 border border-white/15">
            <div className="h-full rounded-full bg-[#f8e71c] w-[83%]" />
          </div>
        </div>
      </div>
    </section>
  );
};
