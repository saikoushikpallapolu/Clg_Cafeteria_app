"use client";

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { QRCodeSVG } from 'qrcode.react';
import { Share, Wallet } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { Button } from '@/components/ui/Button';

export default function CafePassScreen() {
  const router = useRouter();
  const { selectedSlot } = useStore();
  
  // Timer state
  const [timeLeft, setTimeLeft] = useState({ h: 0, m: 22, s: 14 });

  useEffect(() => {
    // Mock countdown
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { h, m, s } = prev;
        if (s > 0) s--;
        else {
          s = 59;
          if (m > 0) m--;
          else {
            m = 59;
            if (h > 0) h--;
          }
        }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (val: number) => val.toString().padStart(2, '0');

  // Since it's a prototype, if they reload and lose slot state, just show a dummy pass
  const slotTime = selectedSlot?.time || "12:30 PM";

  return (
    <div className="min-h-screen bg-surface-grey flex flex-col items-center pt-8 pb-24 px-4 overflow-hidden">
      
      {/* The CafePass Ticket */}
      <div className="w-[85%] max-w-[360px] relative drop-shadow-xl mb-10">
        
        {/* Top Dark Section */}
        <div className="bg-ticket-bg rounded-t-2xl pt-6 pb-8 px-6 text-white relative border-b-2 border-ticket-gold">
          <div className="flex justify-between items-center mb-6">
            <span className="text-[13px] font-bold tracking-wider">CaféQ</span>
            <span className="text-text-tertiary text-[10px] text-right max-w-[60%]">Vallurupalli Nageswara Rao Vignan Jyothi Institute of Engineering and Technology</span>
          </div>
          
          <div className="bg-white p-3 rounded-xl mx-auto w-fit mb-3">
            <QRCodeSVG value="ORDER_CF4472" size={160} fgColor="#0D1B3E" />
          </div>
          <p className="text-center text-text-tertiary text-[12px]">Scan to verify pickup</p>
        </div>

        {/* Dashed Tear Line Notches */}
        <div className="absolute top-[260px] left-[-10px] w-5 h-5 bg-surface-grey rounded-full z-10 -translate-y-1/2"></div>
        <div className="absolute top-[260px] right-[-10px] w-5 h-5 bg-surface-grey rounded-full z-10 -translate-y-1/2"></div>
        <div className="absolute top-[260px] left-0 w-full border-t-[3px] border-dashed border-surface-grey z-10 -translate-y-1/2"></div>

        {/* Bottom Light Section */}
        <div className="bg-white rounded-b-2xl pt-8 pb-6 px-6 relative border-t-2 border-ticket-gold">
          
          <div className="flex justify-between border-b border-border-grey pb-4 mb-4">
            <div className="text-center flex-1">
              <div className="text-text-tertiary text-[11px] font-bold tracking-wider mb-1">PICKUP</div>
              <div className="text-text-primary text-[20px] font-bold">{slotTime}</div>
            </div>
            <div className="w-px bg-border-grey"></div>
            <div className="text-center flex-1">
              <div className="text-text-tertiary text-[11px] font-bold tracking-wider mb-1">DATE</div>
              <div className="text-text-primary text-[20px] font-bold">10 MAY</div>
            </div>
            <div className="w-px bg-border-grey"></div>
            <div className="text-center flex-1">
              <div className="text-text-tertiary text-[11px] font-bold tracking-wider mb-1">ORDER</div>
              <div className="text-text-primary text-[16px] font-bold font-mono mt-1">#CF-4472</div>
            </div>
          </div>

          <div className="mb-1">
            <div className="text-[16px] font-medium text-text-primary">Nikhil R.</div>
          </div>
          <div className="flex justify-between items-end">
            <div className="text-[13px] text-text-secondary max-w-[60%]">2× Chicken Biryani, 1× Lassi</div>
            <div className="text-brand-blue text-[15px] font-bold">₹ 336.00</div>
          </div>
        </div>

      </div>

      {/* Countdown Timer */}
      <div className="text-center mb-8 relative">
        <p className="text-text-secondary text-[14px] mb-2">Time until pickup:</p>
        <div className="text-brand-blue text-[32px] font-bold font-mono tracking-wider">
          {formatTime(timeLeft.h)} : {formatTime(timeLeft.m)} : {formatTime(timeLeft.s)}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4 w-[85%] max-w-[360px]">
        <button className="flex-1 bg-white border border-border-grey text-text-primary py-3 rounded-lg flex items-center justify-center gap-2 text-[14px] font-medium hover:bg-surface-grey transition-colors relative group">
          <Wallet className="w-4 h-4" />
          Add to Wallet
          {/* Tooltip */}
          <div className="absolute bottom-full mb-2 hidden group-hover:block bg-text-primary text-white text-[11px] px-2 py-1 rounded whitespace-nowrap">
            Coming Soon
          </div>
        </button>
        <button className="flex-1 bg-white border border-border-grey text-text-primary py-3 rounded-lg flex items-center justify-center gap-2 text-[14px] font-medium hover:bg-surface-grey transition-colors">
          <Share className="w-4 h-4" />
          Share
        </button>
      </div>

    </div>
  );
}
