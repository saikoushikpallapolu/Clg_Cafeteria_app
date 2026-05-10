"use client";

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Clock, Minus, Plus } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { Badge } from '@/components/ui/Badge';

// Helper to generate slots from 11 AM to 5 PM
const generateSlots = () => {
  const slots = [];
  let currentHour = 11;
  let currentMin = 0;
  
  while (currentHour < 17 || (currentHour === 17 && currentMin === 0)) {
    const period = currentHour >= 12 ? 'PM' : 'AM';
    const displayHour = currentHour > 12 ? currentHour - 12 : currentHour;
    const displayMin = currentMin === 0 ? '00' : '30';
    slots.push({
      id: `slot-${currentHour}-${currentMin}`,
      time: `${displayHour}:${displayMin} ${period}`,
      available: true // mock availability
    });
    
    currentMin += 30;
    if (currentMin === 60) {
      currentMin = 0;
      currentHour += 1;
    }
  }
  return slots;
};

const ALL_SLOTS = generateSlots();

const MOCK_ITEMS: Record<string, any[]> = {
  'Maggie': [
    { id: 'mag1', name: 'Veg Dry Maggie', price: 40, tags: ['Veg'], img: 'https://images.unsplash.com/photo-1612927601601-6638404737ce?w=500&q=80' },
    { id: 'mag2', name: 'Egg Dry Maggie', price: 50, tags: ['Non-Veg'], img: 'https://images.unsplash.com/photo-1612927601601-6638404737ce?w=500&q=80', unavailableAt: '12:30 PM' },
    { id: 'mag3', name: 'Veg Soupy Maggie', price: 45, tags: ['Veg', 'Popular'], img: 'https://images.unsplash.com/photo-1612927601601-6638404737ce?w=500&q=80', unavailableAt: '1:00 PM' },
    { id: 'mag4', name: 'Chicken Soupy Maggie', price: 60, tags: ['Non-Veg'], img: 'https://images.unsplash.com/photo-1612927601601-6638404737ce?w=500&q=80' },
  ],
  'French Fries': [
    { id: 'ff1', name: 'Salted French Fries', price: 60, tags: ['Veg'], img: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?w=500&q=80' },
    { id: 'ff2', name: 'Peri Peri Fries', price: 80, tags: ['Veg', 'Spicy'], img: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?w=500&q=80' },
    { id: 'ff3', name: 'Cheese Loaded Fries', price: 110, tags: ['Veg', 'Popular'], img: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?w=500&q=80' },
  ],
  'Frankie': [
    { id: 'fr1', name: 'Veg Frankie', price: 50, tags: ['Veg'], img: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&q=80' },
    { id: 'fr2', name: 'Paneer Tikka Frankie', price: 80, tags: ['Veg', 'Popular'], img: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&q=80' },
    { id: 'fr3', name: 'Chicken Egg Frankie', price: 90, tags: ['Non-Veg'], img: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&q=80' },
  ],
  'Softie': [
    { id: 'sf1', name: 'Vanilla Softie', price: 30, tags: ['Veg'], img: 'https://images.unsplash.com/photo-1559703248-dcaaec9fab78?w=500&q=80' },
    { id: 'sf2', name: 'Chocolate Softie', price: 40, tags: ['Veg', 'Popular'], img: 'https://images.unsplash.com/photo-1559703248-dcaaec9fab78?w=500&q=80' },
    { id: 'sf3', name: 'Mixed Twist Softie', price: 45, tags: ['Veg'], img: 'https://images.unsplash.com/photo-1559703248-dcaaec9fab78?w=500&q=80' },
  ],
  'Chinese Fast Food': [
    { id: 'cf1', name: 'Veg Fried Rice', price: 90, tags: ['Veg'], img: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500&q=80' },
    { id: 'cf2', name: 'Chicken Noodles', price: 110, tags: ['Non-Veg', 'Popular'], img: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500&q=80' },
    { id: 'cf3', name: 'Gobi Manchurian', price: 80, tags: ['Veg', 'Spicy'], img: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500&q=80' },
  ],
  'Fruit Juices & Milkshakes': [
    { id: 'jm1', name: 'Fresh Orange Juice', price: 50, tags: ['Veg', 'Healthy'], img: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500&q=80' },
    { id: 'jm2', name: 'Oreo Milkshake', price: 80, tags: ['Veg', 'Popular'], img: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500&q=80' },
    { id: 'jm3', name: 'Cold Coffee', price: 60, tags: ['Veg'], img: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500&q=80' },
  ],
  'Sandwiches, Pizzas & Burgers': [
    { id: 'spb1', name: 'Veg Grilled Sandwich', price: 60, tags: ['Veg'], img: 'https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=500&q=80' },
    { id: 'spb2', name: 'Chicken Burger', price: 95, tags: ['Non-Veg'], img: 'https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=500&q=80' },
    { id: 'spb3', name: 'Margherita Pizza', price: 120, tags: ['Veg', 'Popular'], img: 'https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=500&q=80' },
  ],
  'Waffles': [
    { id: 'wf1', name: 'Classic Maple Waffle', price: 90, tags: ['Veg'], img: 'https://images.unsplash.com/photo-1562376552-0d160a2f9fa4?w=500&q=80' },
    { id: 'wf2', name: 'Nutella Loaded Waffle', price: 130, tags: ['Veg', 'Popular'], img: 'https://images.unsplash.com/photo-1562376552-0d160a2f9fa4?w=500&q=80' },
  ],
  'Kirana, Puffs, Samosas': [
    { id: 'kps1', name: 'Aloo Samosa (2 pcs)', price: 30, tags: ['Veg', 'Popular'], img: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500&q=80' },
    { id: 'kps2', name: 'Veg Puff', price: 20, tags: ['Veg'], img: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500&q=80' },
    { id: 'kps3', name: 'Egg Puff', price: 25, tags: ['Non-Veg'], img: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500&q=80' },
    { id: 'kps4', name: 'Lays Magic Masala', price: 20, tags: ['Veg'], img: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500&q=80' },
  ],
};

function MenuContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category');
  const [category, setCategory] = useState<string>('Maggie');
  
  const { selectedSlot, setSelectedSlot, cart, addToCart, updateQuantity } = useStore();

  useEffect(() => {
    if (categoryParam && MOCK_ITEMS[categoryParam]) {
      setCategory(categoryParam);
    }
  }, [categoryParam]);

  const items = MOCK_ITEMS[category] || MOCK_ITEMS['Maggie'];

  const getCartQuantity = (id: string) => {
    return cart.find(item => item.id === id)?.quantity || 0;
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="pb-32">
      <div className="p-4 md:p-6 max-w-4xl mx-auto">
        <h1 className="text-[24px] font-semibold text-text-primary mb-6">{category}</h1>
        
        {/* Slot Selector */}
        <div className="mb-8 bg-white p-4 rounded-xl border border-border-grey shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <Clock className="w-5 h-5 text-brand-blue" />
            <h2 className="text-[16px] font-medium text-text-primary">Select Pickup Time</h2>
          </div>
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
            {ALL_SLOTS.map(slot => {
              // A slot is unavailable if any item currently in the cart is marked unavailable at this time
              const isSlotUnavailable = cart.some(cartItem => cartItem.unavailableAt === slot.time);
              
              return (
                <button
                  key={slot.id}
                  onClick={() => !isSlotUnavailable && setSelectedSlot(slot)}
                  disabled={isSlotUnavailable}
                  className={`flex-shrink-0 px-4 py-2 rounded-lg border text-[14px] font-medium transition-colors ${
                    isSlotUnavailable 
                      ? 'bg-surface-grey border-border-grey text-text-tertiary opacity-50 cursor-not-allowed'
                      : selectedSlot?.id === slot.id 
                        ? 'bg-brand-blue text-white border-brand-blue' 
                        : 'bg-white border-border-grey text-text-primary hover:border-brand-blue/50'
                  }`}
                >
                  {slot.time}
                </button>
              );
            })}
          </div>
        </div>

        {/* Item Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {items.map(item => {
            const isItemUnavailable = selectedSlot && item.unavailableAt === selectedSlot.time;
            
            return (
            <div key={item.id} className={`bg-white border border-border-grey rounded-xl overflow-hidden flex flex-col transition-all ${isItemUnavailable ? 'opacity-50 grayscale' : ''}`}>
              <div className="h-[160px] bg-surface-grey w-full relative">
                <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
                {isItemUnavailable && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <span className="text-white font-medium text-[13px] bg-black/60 px-3 py-1 rounded-full backdrop-blur-sm">Sold Out at {selectedSlot.time}</span>
                  </div>
                )}
              </div>
              <div className="p-4 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-[15px] font-medium text-text-primary leading-tight">{item.name}</h3>
                  <span className="text-[15px] font-semibold text-brand-blue ml-2">₹{item.price}</span>
                </div>
                
                <div className="flex flex-wrap gap-1.5 mb-4 flex-1">
                  {item.tags.map((tag: string) => (
                    <Badge key={tag} variant={tag === 'Veg' ? 'green' : tag === 'Non-Veg' ? 'red' : 'amber'}>{tag}</Badge>
                  ))}
                </div>
                
                {getCartQuantity(item.id) > 0 ? (
                  <div className="flex items-center justify-between bg-brand-blue-light rounded-lg p-1.5">
                    <button onClick={() => updateQuantity(item.id, getCartQuantity(item.id) - 1)} className="p-1.5 text-brand-blue bg-white rounded shadow-sm"><Minus className="w-4 h-4"/></button>
                    <span className="font-semibold text-[15px] w-8 text-center text-brand-blue">{getCartQuantity(item.id)}</span>
                    <button onClick={() => updateQuantity(item.id, getCartQuantity(item.id) + 1)} className="p-1.5 text-brand-blue bg-white rounded shadow-sm"><Plus className="w-4 h-4"/></button>
                  </div>
                ) : (
                  <button 
                    className={`w-full py-2.5 rounded-lg text-[14px] font-medium transition-colors ${
                      isItemUnavailable 
                        ? 'bg-surface-grey text-text-tertiary cursor-not-allowed'
                        : 'bg-brand-blue text-white hover:bg-brand-blue-mid'
                    }`}
                    onClick={() => {
                      if (!isItemUnavailable) addToCart(item);
                    }}
                    disabled={isItemUnavailable}
                  >
                    + Add to Cart
                  </button>
                )}
              </div>
            </div>
            );
          })}
        </div>
      </div>

      {/* Cart Summary Bar */}
      {cartItemCount > 0 && (
        <div className="fixed bottom-[80px] md:bottom-0 left-0 right-0 bg-white border-t border-border-grey px-4 py-3 z-40">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-2 text-brand-blue font-medium">
              <span className="text-[18px]">🛒</span>
              <span>{cartItemCount} items — ₹ {cartTotal}</span>
            </div>
            <button 
              className="bg-brand-blue text-white px-5 py-2.5 rounded-lg font-medium text-[15px] hover:bg-brand-blue-mid transition-colors"
              onClick={() => router.push('/cart')}
            >
              View Cart →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function MenuScreen() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-text-secondary">Loading menu...</div>}>
      <MenuContent />
    </Suspense>
  );
}
