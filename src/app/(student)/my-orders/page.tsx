"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import { Clock, QrCode } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

const PAST_ORDERS = [
  { id: '#CF-4472', date: '10 May 2026', time: '12:30 PM', items: '2× Veg Dry Maggie, 1× Oreo Milkshake', total: 160, status: 'Upcoming' },
  { id: '#CF-4460', date: '08 May 2026', time: '1:00 PM', items: '1× Chicken Burger, 1× Fries', total: 155, status: 'Completed' },
  { id: '#CF-4412', date: '05 May 2026', time: '11:30 AM', items: '1× Margherita Pizza', total: 120, status: 'Completed' },
];

export default function MyOrdersPage() {
  const router = useRouter();

  const getStatusColor = (status: string) => {
    if (status === 'Upcoming') return 'blue';
    if (status === 'Completed') return 'green';
    return 'gray';
  };

  return (
    <div className="p-4 md:p-8 max-w-2xl mx-auto pb-32">
      <h1 className="text-[22px] font-semibold text-text-primary mb-6">My Orders</h1>
      
      <div className="space-y-4">
        {PAST_ORDERS.map((order) => (
          <Card key={order.id} className="p-0 overflow-hidden shadow-sm">
            <div className="p-4 border-b border-border-grey flex justify-between items-start bg-surface-grey/50">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[14px] font-mono font-bold text-brand-blue">{order.id}</span>
                  <Badge variant={getStatusColor(order.status)}>{order.status}</Badge>
                </div>
                <div className="text-[13px] text-text-secondary flex items-center gap-1.5 mt-1">
                  <Clock className="w-3.5 h-3.5" />
                  {order.date} • {order.time}
                </div>
              </div>
              <div className="text-right">
                <div className="text-[15px] font-semibold text-text-primary">₹ {order.total}</div>
              </div>
            </div>
            
            <div className="p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="text-[14px] text-text-primary">
                {order.items}
              </div>
              
              {order.status === 'Upcoming' ? (
                <button 
                  className="w-full sm:w-auto bg-brand-blue text-white px-4 py-2 rounded-lg text-[13px] font-medium hover:bg-brand-blue-mid flex items-center justify-center gap-2"
                  onClick={() => router.push('/cafepass')}
                >
                  <QrCode className="w-4 h-4" />
                  View Ticket
                </button>
              ) : (
                <button 
                  className="w-full sm:w-auto bg-white border border-border-grey text-text-primary px-4 py-2 rounded-lg text-[13px] font-medium hover:bg-surface-grey flex items-center justify-center gap-2"
                  onClick={() => router.push('/menu?category=Maggie')}
                >
                  Order Again
                </button>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
