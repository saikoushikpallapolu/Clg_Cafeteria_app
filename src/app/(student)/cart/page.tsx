"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Clock, Info, Lock, Minus, Plus, X } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { Card } from '@/components/ui/Card';

export default function CartScreen() {
  const router = useRouter();
  const { selectedSlot, cart, updateQuantity, removeFromCart, clearCart } = useStore();
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('UPI');

  // Redirect if empty or no slot
  React.useEffect(() => {
    if (!selectedSlot || cart.length === 0) {
      router.push('/home');
    }
  }, [selectedSlot, cart, router]);

  if (!selectedSlot || cart.length === 0) return null;

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const gst = subtotal * 0.05;
  const total = subtotal + gst;

  const handlePlaceOrder = () => {
    setIsProcessing(true);
    // Simulate API call
    setTimeout(() => {
      setIsProcessing(false);
      clearCart();
      router.push('/cafepass');
    }, 1500);
  };

  return (
    <div className="pb-[140px] md:pb-[100px] bg-surface-grey min-h-screen">
      <div className="p-4 md:p-6 max-w-2xl mx-auto">
        <h1 className="text-[22px] font-semibold text-text-primary mb-4">Your Order</h1>

        {/* Cart Items */}
        <div className="bg-white border border-border-grey rounded-xl overflow-hidden mb-6">
          {cart.map((item, index) => (
            <div key={item.id} className={`p-4 flex items-center gap-4 ${index !== cart.length - 1 ? 'border-b border-border-grey' : ''}`}>
              <div className="w-12 h-12 bg-surface-grey rounded-lg overflow-hidden flex-shrink-0">
                <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <div className="text-[15px] font-medium text-text-primary leading-tight mb-1">{item.name}</div>
                <div className="text-[13px] text-text-secondary">₹{item.price} / unit</div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <div className="text-[15px] font-semibold text-brand-blue">₹{item.price * item.quantity}</div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center bg-surface-grey rounded-md p-1">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-0.5 text-brand-blue"><Minus className="w-3.5 h-3.5"/></button>
                    <span className="font-semibold text-[13px] w-6 text-center">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-0.5 text-brand-blue"><Plus className="w-3.5 h-3.5"/></button>
                  </div>
                  <button onClick={() => removeFromCart(item.id)} className="text-danger-red p-1"><X className="w-4 h-4"/></button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Slot Confirmation */}
        <Card className="mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-brand-blue-light rounded-full flex items-center justify-center text-brand-blue">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[15px] font-medium text-text-primary">Pickup Slot: {selectedSlot.time} – {selectedSlot.end}</div>
                <div className="text-[13px] text-text-secondary">Saturday, 10 May 2026</div>
              </div>
            </div>
            <button className="text-[14px] font-medium text-brand-blue hover:underline" onClick={() => router.push('/home')}>
              Change Slot
            </button>
          </div>
        </Card>

        {/* Summary */}
        <Card className="mb-6 bg-surface-grey border-none">
          <div className="space-y-3">
            <div className="flex justify-between text-[15px] text-text-secondary">
              <span>Subtotal</span>
              <span>₹ {subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-[15px] text-text-secondary">
              <span>GST (5%)</span>
              <span>₹ {gst.toFixed(2)}</span>
            </div>
            <div className="pt-3 border-t border-border-grey flex justify-between text-[16px] font-semibold text-brand-blue">
              <span>Total</span>
              <span>₹ {total.toFixed(2)}</span>
            </div>
          </div>
        </Card>

        <div className="bg-brand-blue-light border-l-4 border-brand-blue p-3 rounded-r-lg flex items-start gap-3 mb-6">
          <Info className="w-5 h-5 text-brand-blue flex-shrink-0 mt-0.5" />
          <p className="text-[13px] text-text-secondary">Cancel at least 15 minutes before your slot. Frequent no-shows may affect future bookings.</p>
        </div>

        <textarea 
          placeholder="Any special instructions? (optional)"
          className="w-full bg-white border border-border-grey rounded-lg p-3 text-[14px] h-[80px] focus:outline-none focus:border-brand-blue mb-6 resize-none"
        ></textarea>
        
        <div className="mb-2">
          <label className="text-[14px] font-medium text-text-primary mb-3 block">Pay via:</label>
          <div className="flex gap-3">
            {['UPI', 'Cafeteria Wallet'].map(method => (
              <button
                key={method}
                className={`flex-1 py-3 rounded-lg border text-[14px] font-medium transition-colors ${paymentMethod === method ? 'border-brand-blue bg-brand-blue-light text-brand-blue' : 'border-border-grey bg-white text-text-secondary'}`}
                onClick={() => setPaymentMethod(method)}
              >
                {method}
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* Fixed Bottom Bar */}
      <div className="fixed bottom-[60px] md:bottom-0 left-0 right-0 bg-white border-t border-border-grey p-4 z-40">
        <div className="max-w-2xl mx-auto flex flex-col gap-2">
          <button 
            className="w-full bg-brand-blue text-white py-3.5 rounded-lg text-[16px] font-medium hover:bg-brand-blue-mid transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
            onClick={handlePlaceOrder}
            disabled={isProcessing}
          >
            {isProcessing ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                Processing Payment...
              </>
            ) : (
              'Pay & Confirm Booking'
            )}
          </button>
          <div className="flex items-center justify-center gap-1.5 text-[12px] text-text-tertiary">
            <Lock className="w-3.5 h-3.5" />
            Secure order powered by {paymentMethod}
          </div>
        </div>
      </div>
    </div>
  );
}
