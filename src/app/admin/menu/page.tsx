"use client";

import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Image as ImageIcon } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useStore } from '@/store/useStore';

const CATEGORIES = [
  { id: 'maggie', name: 'Maggie' },
  { id: 'french-fries', name: 'French Fries' },
  { id: 'frankie', name: 'Frankie' },
  { id: 'softie', name: 'Softie' },
  { id: 'chinese', name: 'Chinese Fast Food' },
  { id: 'juices', name: 'Fruit Juices & Milkshakes' },
  { id: 'sandwiches', name: 'Sandwiches, Pizzas & Burgers' },
  { id: 'waffles', name: 'Waffles' },
  { id: 'kirana', name: 'Kirana, Puffs, Samosas' },
];

const MOCK_ITEMS: Record<string, any[]> = {
  'Maggie': [
    { id: 'mag1', name: 'Veg Dry Maggie', price: 40, available: true, img: 'https://images.unsplash.com/photo-1612927601601-6638404737ce?w=500&q=80' },
    { id: 'mag2', name: 'Egg Dry Maggie', price: 50, available: true, img: 'https://images.unsplash.com/photo-1612927601601-6638404737ce?w=500&q=80' },
    { id: 'mag3', name: 'Veg Soupy Maggie', price: 45, available: false, img: 'https://images.unsplash.com/photo-1612927601601-6638404737ce?w=500&q=80' },
  ],
  'Softie': [
    { id: 'sf1', name: 'Vanilla Softie', price: 30, available: true, img: 'https://images.unsplash.com/photo-1559703248-dcaaec9fab78?w=500&q=80' },
    { id: 'sf2', name: 'Chocolate Softie', price: 40, available: true, img: 'https://images.unsplash.com/photo-1559703248-dcaaec9fab78?w=500&q=80' },
  ]
};

export default function MenuManagement() {
  const { adminStall } = useStore();
  const [activeCat, setActiveCat] = useState('Maggie');

  // Filter categories based on adminStall
  const displayCategories = adminStall === 'All Stalls' 
    ? CATEGORIES 
    : CATEGORIES.filter(c => c.name === adminStall);

  useEffect(() => {
    if (adminStall !== 'All Stalls') {
      setActiveCat(adminStall);
    } else {
      setActiveCat('Maggie');
    }
  }, [adminStall]);

  // Generate fallback items if mock items don't exist for category
  const getItemsForCat = (catName: string) => {
    if (MOCK_ITEMS[catName]) return MOCK_ITEMS[catName];
    return [
      { id: catName+'-1', name: `Standard ${catName} Item`, price: 50, available: true, img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=80' },
      { id: catName+'-2', name: `Premium ${catName} Item`, price: 80, available: true, img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=80' },
    ];
  };

  const items = getItemsForCat(activeCat);

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-full">
      
      {/* Categories Sidebar */}
      <div className="w-full lg:w-[240px] flex flex-col gap-4 flex-shrink-0">
        <div className="flex justify-between items-center bg-brand-blue-light text-brand-blue p-4 rounded-xl border border-brand-blue/20">
          <span className="font-medium text-[15px]">Stall Status</span>
          <div className="w-10 h-5 bg-brand-blue rounded-full relative cursor-pointer">
            <div className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-white"></div>
          </div>
        </div>

        <Card className="p-2 flex flex-col gap-1 shadow-sm overflow-x-auto lg:overflow-visible">
          <div className="flex lg:flex-col min-w-max lg:min-w-0 pb-2 lg:pb-0">
            {displayCategories.map(cat => (
              <button 
                key={cat.id}
                className={`flex items-center justify-between p-3 rounded-lg text-[14px] font-medium transition-colors ${activeCat === cat.name ? 'bg-brand-blue text-white' : 'text-text-secondary hover:bg-surface-grey'}`}
                onClick={() => setActiveCat(cat.name)}
              >
                <span>{cat.name}</span>
              </button>
            ))}
          </div>
          <button className="flex items-center gap-2 p-3 text-brand-blue text-[14px] font-medium hover:bg-brand-blue-light rounded-lg mt-2 lg:mt-auto">
            <Plus className="w-4 h-4" /> Add Category
          </button>
        </Card>
      </div>

      {/* Main Area: Items Grid */}
      <div className="flex-1 flex flex-col">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-[20px] font-semibold text-text-primary">{activeCat} Items</h2>
          <Button className="flex items-center gap-2">
            <Plus className="w-4 h-4" /> Add New Item
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {items.map(item => (
            <Card key={item.id} className="p-0 overflow-hidden flex flex-col shadow-sm group">
              <div className="h-[140px] bg-surface-grey relative">
                <img src={item.img} alt={item.name} className={`w-full h-full object-cover transition-opacity ${!item.available ? 'opacity-50 grayscale' : ''}`} />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button className="bg-white/90 text-text-primary px-3 py-1.5 rounded flex items-center gap-2 text-[13px] font-medium">
                    <ImageIcon className="w-4 h-4" /> Change Image
                  </button>
                </div>
              </div>
              
              <div className="p-4 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-2">
                  <h3 className={`text-[15px] font-semibold ${!item.available ? 'text-text-secondary line-through' : 'text-text-primary'}`}>{item.name}</h3>
                  <span className="text-[15px] font-bold text-brand-blue">₹{item.price}</span>
                </div>
                
                <div className="flex items-center justify-between mt-auto pt-4">
                  <div className="flex items-center gap-2">
                    <div className={`w-9 h-5 rounded-full relative cursor-pointer transition-colors ${item.available ? 'bg-slot-green' : 'bg-border-grey'}`}>
                      <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform ${item.available ? 'left-[18px]' : 'left-0.5'}`}></div>
                    </div>
                    <span className={`text-[13px] ${item.available ? 'text-slot-green font-medium' : 'text-text-tertiary'}`}>
                      {item.available ? 'Available' : 'Unavailable'}
                    </span>
                  </div>
                  
                  <div className="flex gap-1">
                    <button className="p-1.5 text-text-secondary hover:text-brand-blue hover:bg-brand-blue-light rounded">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button className="p-1.5 text-text-secondary hover:text-danger-red hover:bg-slot-red-bg rounded">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
