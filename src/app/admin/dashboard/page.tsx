"use client";

import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { TrendingUp, Clock, AlertCircle } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { useStore } from '@/store/useStore';

const LIVE_ORDERS = [
  { id: '#CF-4475', name: 'Rahul V.', roll: '210101', items: '1× Masala Dosa, 1× Coffee', slot: '12:30 PM', status: 'Pending', timeMs: 1200000 },
  { id: '#CF-4474', name: 'Sneha M.', roll: '210142', items: '2× Biryani', slot: '12:40 PM', status: 'Ready', timeMs: 1800000 },
  { id: '#CF-4473', name: 'Karthik S.', roll: '210205', items: '1× Meals, 1× Lassi', slot: '12:30 PM', status: 'Picked Up', timeMs: 0 },
];

const FORECAST_DATA = [
  { slot: '12:10', actual: 25, forecast: 25 },
  { slot: '12:20', actual: 25, forecast: 22 },
  { slot: '12:30', actual: 18, forecast: 20 },
  { slot: '12:40', actual: 4, forecast: 15 },
  { slot: '12:50', actual: 2, forecast: 10 },
];

export default function AdminDashboard() {
  const [autoScroll, setAutoScroll] = useState(true);
  const { adminStall } = useStore();

  const getSlotColor = (actual: number, capacity = 25) => {
    const ratio = actual / capacity;
    if (ratio >= 0.8) return '#E74C3C'; // red
    if (ratio >= 0.5) return '#F39C12'; // amber
    return '#2ECC71'; // green
  };

  const getStallMetrics = () => {
    if (adminStall === 'All Stalls') return { total: 127, pending: 23, rev: '18,450', wait: '8.2 min' };
    if (adminStall === 'Maggie') return { total: 42, pending: 8, rev: '3,200', wait: '5.1 min' };
    if (adminStall === 'Softie') return { total: 35, pending: 2, rev: '1,400', wait: '2.0 min' };
    if (adminStall === 'French Fries') return { total: 28, pending: 5, rev: '2,100', wait: '6.5 min' };
    return { total: 15, pending: 3, rev: '1,100', wait: '4.5 min' }; // default for others
  };

  const metrics = getStallMetrics();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-8">
      
      {/* Panel 1: Live Order Feed */}
      <Card className="h-[400px] flex flex-col p-0 overflow-hidden shadow-sm">
        <div className="p-4 border-b border-border-grey flex justify-between items-center bg-white z-10">
          <div className="flex items-center gap-2">
            <h2 className="text-[16px] font-semibold text-text-primary">Live Orders</h2>
            <div className="w-2.5 h-2.5 bg-slot-green rounded-full animate-pulse"></div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[13px] text-text-secondary">Auto-scroll</span>
            <button 
              className={`w-10 h-5 rounded-full relative transition-colors ${autoScroll ? 'bg-brand-blue' : 'bg-surface-grey border border-border-grey'}`}
              onClick={() => setAutoScroll(!autoScroll)}
            >
              <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform ${autoScroll ? 'left-[22px]' : 'left-0.5 border border-border-grey'}`}></div>
            </button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-2">
          {LIVE_ORDERS.map(order => (
            <div key={order.id} className="bg-white border border-border-grey p-3 rounded-lg flex items-center justify-between hover:bg-surface-grey cursor-pointer transition-colors">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[14px] font-medium text-text-primary">{order.name}</span>
                  <span className="text-[12px] text-text-secondary">({order.roll})</span>
                </div>
                <div className="text-[13px] text-text-secondary">{order.items}</div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <Badge variant={
                  order.status === 'Pending' ? 'amber' : 
                  order.status === 'Ready' ? 'blue' : 'green'
                }>{order.status}</Badge>
                <div className="text-[12px] font-medium text-text-primary flex items-center gap-1">
                  <Clock className="w-3 h-3 text-text-tertiary" />
                  {order.slot}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Panel 2: Slot Demand Heatmap (Only for All Stalls) */}
      {adminStall === 'All Stalls' && (
        <Card className="h-[400px] flex flex-col shadow-sm">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-[16px] font-semibold text-text-primary mb-1">Slot Demand Forecast</h2>
              <p className="text-[13px] text-text-secondary">Forecast vs Actual Bookings</p>
            </div>
          </div>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={FORECAST_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="slot" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#5A6680' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#5A6680' }} />
                <Tooltip cursor={{ fill: '#F4F6F9' }} />
                <Bar dataKey="forecast" fill="#E8EFFD" radius={[4, 4, 0, 0]} barSize={30} />
                <Bar dataKey="actual" radius={[4, 4, 0, 0]} barSize={30}>
                  {FORECAST_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={getSlotColor(entry.actual)} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      )}

      {/* Panel 3: Preparation Queue */}
      <Card className="h-[400px] flex flex-col p-0 overflow-hidden shadow-sm">
        <div className="p-4 border-b border-border-grey">
          <h2 className="text-[16px] font-semibold text-text-primary mb-1">Preparation Queue</h2>
          <p className="text-[13px] text-text-secondary">By item, for next 2 slots</p>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          <div>
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-border-grey">
              <span className="text-[14px] font-semibold text-brand-blue">12:30 PM Slot (18 orders)</span>
              <button className="text-[12px] font-medium text-brand-blue bg-brand-blue-light px-3 py-1 rounded hover:bg-brand-blue-mid hover:text-white transition-colors">
                Mark All Ready
              </button>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-2 rounded hover:bg-surface-grey">
                <div className="flex items-center gap-3">
                  <input type="checkbox" className="w-4 h-4 accent-brand-blue" />
                  <span className="text-[14px] text-text-primary font-medium">Chicken Biryani</span>
                </div>
                <span className="text-[14px] font-semibold text-text-primary bg-surface-grey px-2 py-0.5 rounded">× 12</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded bg-slot-amber-bg border border-slot-amber/20">
                <div className="flex items-center gap-3">
                  <input type="checkbox" className="w-4 h-4 accent-brand-blue" />
                  <span className="text-[14px] text-slot-amber font-medium flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4" /> Masala Dosa
                  </span>
                </div>
                <span className="text-[14px] font-semibold text-slot-amber bg-white px-2 py-0.5 rounded">× 8</span>
              </div>
            </div>
          </div>
          
          <div>
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-border-grey">
              <span className="text-[14px] font-semibold text-brand-blue">12:40 PM Slot (4 orders)</span>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-2 rounded hover:bg-surface-grey">
                <div className="flex items-center gap-3">
                  <input type="checkbox" className="w-4 h-4 accent-brand-blue" />
                  <span className="text-[14px] text-text-primary font-medium">Sweet Lassi</span>
                </div>
                <span className="text-[14px] font-semibold text-text-primary bg-surface-grey px-2 py-0.5 rounded">× 4</span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Panel 4: Today's Snapshot */}
      <Card className="h-[400px] flex flex-col shadow-sm">
        <div className="mb-4">
          <h2 className="text-[16px] font-semibold text-text-primary">Today's Summary</h2>
        </div>
        <div className="grid grid-cols-2 gap-4 flex-1">
          <div className="bg-surface-grey p-4 rounded-xl border border-border-grey flex flex-col justify-center">
            <div className="text-[13px] text-text-secondary mb-1">Total Orders</div>
            <div className="flex items-end gap-2">
              <span className="text-[28px] font-bold text-text-primary leading-none">{metrics.total}</span>
              <TrendingUp className="w-5 h-5 text-slot-green mb-1" />
            </div>
          </div>
          <div className="bg-slot-amber-bg p-4 rounded-xl border border-slot-amber/20 flex flex-col justify-center">
            <div className="text-[13px] text-slot-amber font-medium mb-1">Pending</div>
            <span className="text-[28px] font-bold text-slot-amber leading-none">{metrics.pending}</span>
          </div>
          <div className="bg-brand-blue-light p-4 rounded-xl border border-brand-blue/20 flex flex-col justify-center">
            <div className="text-[13px] text-brand-blue font-medium mb-1">Revenue</div>
            <span className="text-[24px] font-bold text-brand-blue leading-none">₹ {metrics.rev}</span>
          </div>
          <div className="bg-slot-green-bg p-4 rounded-xl border border-slot-green/20 flex flex-col justify-center">
            <div className="text-[13px] text-slot-green font-medium mb-1">Avg. Wait Time</div>
            <span className="text-[24px] font-bold text-slot-green leading-none">{metrics.wait}</span>
          </div>
        </div>
        
        <div className="mt-6">
          <div className="flex justify-between text-[12px] text-text-secondary mb-2">
            <span>Peak Hour Gauge</span>
            <span className="text-slot-amber font-medium">Moderate Load</span>
          </div>
          <div className="w-full h-2 bg-surface-grey rounded-full overflow-hidden mb-4">
            <div className="h-full bg-gradient-to-r from-slot-green via-slot-amber to-slot-red w-[65%]"></div>
          </div>
          <button className="w-full bg-white border border-border-grey text-text-primary py-2.5 rounded-lg text-[14px] font-medium hover:bg-surface-grey transition-colors">
            Export Today's Report
          </button>
        </div>
      </Card>
      
    </div>
  );
}
