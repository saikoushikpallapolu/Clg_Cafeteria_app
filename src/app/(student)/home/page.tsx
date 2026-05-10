"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import { User } from 'lucide-react';
import { Card } from '@/components/ui/Card';

const CATEGORIES = [
  { id: 'maggie', name: 'Maggie', img: 'https://images.unsplash.com/photo-1612927601601-6638404737ce?w=500&q=80' },
  { id: 'french-fries', name: 'French Fries', img: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?w=500&q=80' },
  { id: 'frankie', name: 'Frankie', img: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&q=80' },
  { id: 'softie', name: 'Softie', img: 'https://images.unsplash.com/photo-1559703248-dcaaec9fab78?w=500&q=80' },
  { id: 'chinese', name: 'Chinese Fast Food', img: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500&q=80' },
  { id: 'juices', name: 'Fruit Juices & Milkshakes', img: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500&q=80' },
  { id: 'sandwiches', name: 'Sandwiches, Pizzas & Burgers', img: 'https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=500&q=80' },
  { id: 'waffles', name: 'Waffles', img: 'https://images.unsplash.com/photo-1562376552-0d160a2f9fa4?w=500&q=80' },
  { id: 'kirana', name: 'Kirana, Puffs, Samosas', img: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500&q=80' },
];

export default function Home() {
  const router = useRouter();

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  const handleCategoryClick = (categoryName: string) => {
    // Navigate to menu and pass category as a query param
    router.push(`/menu?category=${encodeURIComponent(categoryName)}`);
  };

  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto pb-32">
      
      {/* Top Section: Date & Profile */}
      <div className="flex justify-between items-center mb-8 bg-white p-4 rounded-xl shadow-sm border border-border-grey">
        <div>
          <h1 className="text-[20px] font-semibold text-text-primary mb-1">Welcome, Nikhil</h1>
          <p className="text-text-secondary text-[14px]">{today}</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <div className="text-[14px] font-medium text-text-primary">Nikhil R.</div>
            <div className="text-[12px] text-text-secondary">Roll: 210344</div>
          </div>
          <div className="w-12 h-12 bg-brand-blue-light text-brand-blue rounded-full flex items-center justify-center">
            <User className="w-6 h-6" />
          </div>
        </div>
      </div>

      <div className="mb-6">
        <h2 className="text-[18px] font-semibold text-text-primary mb-1">What are you craving?</h2>
        <p className="text-[14px] text-text-secondary">Select a category to view items and book a slot.</p>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {CATEGORIES.map((cat) => (
          <Card 
            key={cat.id} 
            className="p-0 overflow-hidden cursor-pointer group hover:ring-2 hover:ring-brand-blue transition-all"
            onClick={() => handleCategoryClick(cat.name)}
          >
            <div className="h-32 bg-surface-grey relative overflow-hidden">
              <img 
                src={cat.img} 
                alt={cat.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              <div className="absolute bottom-3 left-3 right-3">
                <h3 className="text-white font-medium text-[15px] leading-tight drop-shadow-md">
                  {cat.name}
                </h3>
              </div>
            </div>
          </Card>
        ))}
      </div>

    </div>
  );
}
