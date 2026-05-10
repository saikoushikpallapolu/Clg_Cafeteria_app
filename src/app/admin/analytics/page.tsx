"use client";

import React from 'react';
import { LineChart, Line, BarChart, Bar, AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from 'recharts';
import { Download, Calendar } from 'lucide-react';
import { Card } from '@/components/ui/Card';

const WAIT_TIME_DATA = [
  { day: 'Mon', wait: 14, baseline: 22 },
  { day: 'Tue', wait: 12, baseline: 22 },
  { day: 'Wed', wait: 15, baseline: 22 },
  { day: 'Thu', wait: 8, baseline: 22 },
  { day: 'Fri', wait: 10, baseline: 22 },
];

const REVENUE_DATA = [
  { day: 'Mon', rev: 14500 },
  { day: 'Tue', rev: 16200 },
  { day: 'Wed', rev: 15800 },
  { day: 'Thu', rev: 18450 },
  { day: 'Fri', rev: 19100 },
];

const TOP_ITEMS = [
  { name: 'Biryani', count: 420 },
  { name: 'Meals', count: 310 },
  { name: 'Dosa', count: 280 },
  { name: 'Lassi', count: 190 },
  { name: 'Coffee', count: 150 },
];

export default function AnalyticsPage() {
  return (
    <div className="pb-8 space-y-6">
      
      {/* Date Filter Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-border-grey">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <Calendar className="w-5 h-5 text-text-tertiary" />
          <select className="bg-surface-grey border border-border-grey rounded-lg px-3 py-2 text-[14px] font-medium text-text-primary focus:outline-none focus:border-brand-blue flex-1 sm:flex-none">
            <option>Today</option>
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>Custom Range...</option>
          </select>
        </div>
        <button className="flex items-center justify-center gap-2 bg-white border border-border-grey text-text-primary px-4 py-2 rounded-lg text-[14px] font-medium hover:bg-surface-grey transition-colors w-full sm:w-auto">
          <Download className="w-4 h-4" /> Export Report
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Wait Time Trend */}
        <Card className="h-[350px] flex flex-col shadow-sm">
          <div className="mb-4">
            <h3 className="text-[16px] font-semibold text-text-primary mb-1">Queue Wait Time Trend</h3>
            <p className="text-[13px] text-text-secondary">Average wait time (minutes)</p>
          </div>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={WAIT_TIME_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E6EE" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#5A6680' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#5A6680' }} />
                <Tooltip cursor={{ stroke: '#E2E6EE', strokeWidth: 1, strokeDasharray: '3 3' }} />
                <Line type="monotone" dataKey="wait" name="Avg Wait" stroke="#2ECC71" strokeWidth={3} dot={{ r: 4, fill: '#2ECC71', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
                <Line type="step" dataKey="baseline" name="Old Baseline" stroke="#E74C3C" strokeWidth={2} strokeDasharray="5 5" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Revenue Over Time */}
        <Card className="h-[350px] flex flex-col shadow-sm">
          <div className="mb-4">
            <h3 className="text-[16px] font-semibold text-text-primary mb-1">Revenue Over Time</h3>
            <p className="text-[13px] text-text-secondary">Daily revenue collected (₹)</p>
          </div>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={REVENUE_DATA} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#003DA5" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#003DA5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E6EE" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#5A6680' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#5A6680' }} tickFormatter={(val) => \`₹\${val/1000}k\`} />
                <Tooltip />
                <Area type="monotone" dataKey="rev" name="Revenue" stroke="#003DA5" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Top Items */}
        <Card className="h-[350px] flex flex-col shadow-sm">
          <div className="mb-4">
            <h3 className="text-[16px] font-semibold text-text-primary mb-1">Top 5 Items</h3>
            <p className="text-[13px] text-text-secondary">By quantity ordered</p>
          </div>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart layout="vertical" data={TOP_ITEMS} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                <XAxis type="number" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#5A6680' }} />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 13, fill: '#0D1B3E', fontWeight: 500 }} width={70} />
                <Tooltip cursor={{ fill: '#F4F6F9' }} />
                <Bar dataKey="count" fill="#1A56C4" radius={[0, 4, 4, 0]} barSize={20}>
                  {TOP_ITEMS.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 0 ? '#003DA5' : '#E8EFFD'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Small Metrics Grid */}
        <div className="grid grid-cols-2 gap-6">
          <Card className="flex flex-col items-center justify-center text-center shadow-sm">
            <h3 className="text-[14px] font-medium text-text-secondary mb-3">Recommendation Adoption</h3>
            <div className="w-24 h-24 relative mb-2">
              <svg viewBox="0 0 36 36" className="w-full h-full text-brand-blue">
                <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#E2E6EE" strokeWidth="3" />
                <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="78, 100" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center text-[22px] font-bold text-text-primary">
                78%
              </div>
            </div>
            <p className="text-[12px] text-text-tertiary px-4">Students selected at least one AI-recommended item.</p>
          </Card>
          
          <Card className="flex flex-col items-center justify-center text-center shadow-sm border-t-4 border-t-slot-green">
            <h3 className="text-[14px] font-medium text-text-secondary mb-2">No-show Rate</h3>
            <div className="text-[42px] font-bold text-text-primary mb-2">
              1.2<span className="text-[20px]">%</span>
            </div>
            <div className="bg-slot-green-bg text-slot-green px-3 py-1 rounded-full text-[12px] font-medium inline-flex items-center gap-1">
              ↓ 0.4% from avg
            </div>
          </Card>
        </div>

      </div>
    </div>
  );
}
