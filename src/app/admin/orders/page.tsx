"use client";

import React, { useState } from 'react';
import { Search, Filter, Download, ChevronRight, X } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

const ORDERS = [
  { id: '#CF-4475', name: 'Rahul V.', roll: '210101', items: '1× Masala Dosa, 1× Coffee', slot: '12:30 PM', amount: 90, status: 'Pending', date: '10 May 2026' },
  { id: '#CF-4474', name: 'Sneha M.', roll: '210142', items: '2× Biryani', slot: '12:40 PM', amount: 280, status: 'Ready', date: '10 May 2026' },
  { id: '#CF-4473', name: 'Karthik S.', roll: '210205', items: '1× Meals, 1× Lassi', slot: '12:30 PM', amount: 120, status: 'Picked Up', date: '10 May 2026' },
  { id: '#CF-4472', name: 'Nikhil R.', roll: '210344', items: '2× Chicken Biryani, 1× Lassi', slot: '12:30 PM', amount: 336, status: 'Picked Up', date: '10 May 2026' },
  { id: '#CF-4471', name: 'Pooja K.', roll: '210118', items: '1× Noodles', slot: '12:10 PM', amount: 70, status: 'No-show', date: '10 May 2026' },
];

export default function AllOrders() {
  const [selectedOrder, setSelectedOrder] = useState<any>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending': return 'amber';
      case 'Ready': return 'blue';
      case 'Picked Up': return 'green';
      case 'Cancelled': return 'red';
      case 'No-show': return 'gray';
      default: return 'gray';
    }
  };

  return (
    <div className="h-full flex flex-col relative">
      
      {/* Filter Bar */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-6">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-tertiary" />
          <input 
            type="text" 
            placeholder="Search by name, roll number, or order ID" 
            className="w-full bg-white border border-border-grey rounded-lg pl-9 pr-4 py-2.5 text-[14px] focus:outline-none focus:border-brand-blue shadow-sm"
          />
        </div>
        
        <div className="flex items-center gap-3 w-full md:w-auto">
          <button className="flex items-center gap-2 bg-white border border-border-grey text-text-primary px-4 py-2.5 rounded-lg text-[14px] font-medium hover:bg-surface-grey transition-colors flex-1 md:flex-none justify-center">
            <Filter className="w-4 h-4" /> Filters
          </button>
          <button className="flex items-center gap-2 bg-white border border-border-grey text-text-primary px-4 py-2.5 rounded-lg text-[14px] font-medium hover:bg-surface-grey transition-colors flex-1 md:flex-none justify-center">
            <Download className="w-4 h-4" /> Export
          </button>
        </div>
      </div>

      {/* Orders Table */}
      <Card className="flex-1 p-0 overflow-hidden flex flex-col shadow-sm">
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-surface-grey border-b border-border-grey text-[13px] font-medium text-text-secondary">
                <th className="p-4 py-3">Order ID</th>
                <th className="p-4 py-3">Student</th>
                <th className="p-4 py-3">Items</th>
                <th className="p-4 py-3">Slot</th>
                <th className="p-4 py-3">Amount</th>
                <th className="p-4 py-3">Status</th>
                <th className="p-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {ORDERS.map((order, index) => (
                <tr 
                  key={order.id} 
                  className={`border-b border-border-grey hover:bg-surface-grey/50 cursor-pointer transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-[#FAFBFC]'}`}
                  onClick={() => setSelectedOrder(order)}
                >
                  <td className="p-4 text-[14px] font-mono font-medium text-brand-blue">{order.id}</td>
                  <td className="p-4">
                    <div className="text-[14px] font-medium text-text-primary">{order.name}</div>
                    <div className="text-[12px] text-text-secondary">{order.roll}</div>
                  </td>
                  <td className="p-4 text-[13px] text-text-secondary max-w-[200px] truncate">{order.items}</td>
                  <td className="p-4 text-[14px] text-text-primary">{order.slot}</td>
                  <td className="p-4 text-[14px] font-semibold text-text-primary">₹{order.amount}</td>
                  <td className="p-4">
                    <Badge variant={getStatusColor(order.status)}>{order.status}</Badge>
                  </td>
                  <td className="p-4 text-right">
                    <button className="text-text-tertiary hover:text-brand-blue">
                      <ChevronRight className="w-5 h-5 inline" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        <div className="p-4 border-t border-border-grey flex items-center justify-between text-[13px] text-text-secondary bg-white">
          <span>Showing 1 to 5 of 127 entries</span>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1 border border-border-grey rounded hover:bg-surface-grey" disabled>Prev</button>
            <button className="px-3 py-1 bg-brand-blue text-white rounded">1</button>
            <button className="px-3 py-1 border border-border-grey rounded hover:bg-surface-grey">2</button>
            <button className="px-3 py-1 border border-border-grey rounded hover:bg-surface-grey">Next</button>
          </div>
        </div>
      </Card>

      {/* Side Panel (Order Detail) */}
      {selectedOrder && (
        <>
          {/* Backdrop for mobile */}
          <div className="fixed inset-0 bg-black/20 z-40 lg:hidden" onClick={() => setSelectedOrder(null)} />
          
          <div className="fixed inset-y-0 right-0 w-full md:w-[400px] bg-white shadow-2xl z-50 flex flex-col animate-in slide-in-from-right duration-300">
            <div className="p-4 border-b border-border-grey flex items-center justify-between bg-surface-grey">
              <div>
                <h3 className="text-[16px] font-semibold text-text-primary">{selectedOrder.id}</h3>
                <p className="text-[13px] text-text-secondary">{selectedOrder.date} • {selectedOrder.slot}</p>
              </div>
              <button className="p-2 text-text-secondary hover:bg-border-grey rounded-full" onClick={() => setSelectedOrder(null)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-brand-blue-light text-brand-blue rounded-full flex items-center justify-center font-bold text-[16px]">
                  {selectedOrder.name.charAt(0)}
                </div>
                <div>
                  <div className="text-[16px] font-semibold text-text-primary">{selectedOrder.name}</div>
                  <div className="text-[14px] text-text-secondary">Roll: {selectedOrder.roll}</div>
                </div>
                <div className="ml-auto">
                  <Badge variant={getStatusColor(selectedOrder.status)}>{selectedOrder.status}</Badge>
                </div>
              </div>

              <div className="border border-border-grey rounded-xl overflow-hidden">
                <div className="bg-surface-grey px-4 py-2 text-[13px] font-medium text-text-secondary border-b border-border-grey">
                  Order Items
                </div>
                <div className="p-4 space-y-3">
                  <div className="flex justify-between text-[14px]">
                    <span className="text-text-primary">2× Chicken Biryani</span>
                    <span className="font-medium text-text-primary">₹280</span>
                  </div>
                  <div className="flex justify-between text-[14px]">
                    <span className="text-text-primary">1× Lassi</span>
                    <span className="font-medium text-text-primary">₹40</span>
                  </div>
                  <div className="flex justify-between text-[13px] text-text-secondary pt-3 border-t border-border-grey border-dashed">
                    <span>GST (5%)</span>
                    <span>₹16</span>
                  </div>
                  <div className="flex justify-between text-[16px] font-semibold text-brand-blue pt-1">
                    <span>Total Paid (UPI)</span>
                    <span>₹336</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-[13px] font-medium text-text-secondary uppercase tracking-wider mb-3">Timeline</h4>
                <div className="space-y-4 pl-2 border-l-2 border-border-grey ml-2">
                  <div className="relative">
                    <div className="absolute -left-[13px] top-1 w-2.5 h-2.5 rounded-full bg-brand-blue border-[3px] border-white"></div>
                    <div className="pl-4">
                      <div className="text-[14px] font-medium text-text-primary">Order Placed</div>
                      <div className="text-[12px] text-text-secondary">11:45 AM</div>
                    </div>
                  </div>
                  <div className="relative">
                    <div className="absolute -left-[13px] top-1 w-2.5 h-2.5 rounded-full bg-border-grey border-[3px] border-white"></div>
                    <div className="pl-4">
                      <div className="text-[14px] font-medium text-text-secondary">Prepared</div>
                      <div className="text-[12px] text-text-tertiary">Pending</div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
            
            <div className="p-4 border-t border-border-grey bg-white flex gap-3">
              {selectedOrder.status === 'Pending' && (
                <Button className="flex-1 bg-success-green hover:bg-green-700">Mark Ready</Button>
              )}
              {selectedOrder.status === 'Ready' && (
                <Button className="flex-1">Mark Picked Up</Button>
              )}
              <Button variant="danger" className="flex-1">Cancel Order</Button>
            </div>
          </div>
        </>
      )}

    </div>
  );
}
