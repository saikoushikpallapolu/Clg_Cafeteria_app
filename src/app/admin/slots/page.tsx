"use client";

import React, { useState } from 'react';
import { Clock, Plus, Trash2, Edit2, AlertCircle } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

const INITIAL_SLOTS = [
  { id: '1', start: '12:10 PM', end: '12:20 PM', capacity: 25, status: 'Active', forecast: 25 },
  { id: '2', start: '12:20 PM', end: '12:30 PM', capacity: 25, status: 'Active', forecast: 22 },
  { id: '3', start: '12:30 PM', end: '12:40 PM', capacity: 25, status: 'Paused', forecast: 18 },
];

export default function SlotManagement() {
  const [slots, setSlots] = useState(INITIAL_SLOTS);
  const [editingSlot, setEditingSlot] = useState<any>(null);

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-full">
      
      {/* Left Column: Slot List */}
      <div className="w-full lg:w-[40%] flex flex-col h-[calc(100vh-140px)]">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-[18px] font-semibold text-text-primary">Slots for Today</h2>
          <Badge variant="blue">May 10</Badge>
        </div>
        
        <div className="flex-1 overflow-y-auto pr-2 space-y-3 pb-20 lg:pb-0">
          {slots.map((slot) => (
            <Card 
              key={slot.id} 
              className={`p-4 cursor-pointer hover:border-brand-blue transition-colors ${editingSlot?.id === slot.id ? 'border-brand-blue ring-1 ring-brand-blue bg-brand-blue-light/30' : ''}`}
              onClick={() => setEditingSlot(slot)}
            >
              <div className="flex justify-between items-start mb-3">
                <div className="text-[16px] font-semibold text-text-primary">
                  {slot.start} – {slot.end}
                </div>
                <Badge variant={slot.status === 'Active' ? 'green' : 'amber'}>{slot.status}</Badge>
              </div>
              
              <div className="flex items-center justify-between text-[13px] text-text-secondary">
                <span>Capacity: {slot.capacity}</span>
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> 10 min</span>
              </div>
              
              <div className="mt-3 pt-3 border-t border-border-grey flex justify-between items-center">
                <span className="text-[12px] text-brand-blue">AI Forecast: ~{slot.forecast}</span>
                <div className="flex gap-2">
                  <button className="p-1.5 text-text-tertiary hover:text-brand-blue"><Edit2 className="w-4 h-4"/></button>
                  <button className="p-1.5 text-text-tertiary hover:text-danger-red"><Trash2 className="w-4 h-4"/></button>
                </div>
              </div>
            </Card>
          ))}
          
          <button 
            className="w-full border-2 border-dashed border-border-grey rounded-xl p-4 text-text-secondary flex flex-col items-center justify-center gap-2 hover:bg-surface-grey hover:border-brand-blue hover:text-brand-blue transition-all"
            onClick={() => setEditingSlot({ id: 'new', start: '', end: '', capacity: 25, status: 'Active' })}
          >
            <Plus className="w-6 h-6" />
            <span className="font-medium">Add New Slot</span>
          </button>
        </div>
      </div>

      {/* Right Column: Slot Editor */}
      <div className={`w-full lg:w-[60%] ${!editingSlot ? 'hidden lg:block' : 'block'}`}>
        {editingSlot ? (
          <Card className="h-full flex flex-col p-6 shadow-sm">
            <h3 className="text-[18px] font-semibold text-text-primary mb-6">
              {editingSlot.id === 'new' ? 'Create New Slot' : 'Edit Slot'}
            </h3>
            
            <div className="flex-1 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[14px] font-medium text-text-primary mb-2">Start Time</label>
                  <Input type="time" defaultValue="12:00" />
                </div>
                <div>
                  <label className="block text-[14px] font-medium text-text-primary mb-2">End Time</label>
                  <Input type="time" defaultValue="12:10" />
                </div>
              </div>
              
              <div>
                <label className="block text-[14px] font-medium text-text-primary mb-2">Maximum Capacity</label>
                <Input type="number" defaultValue={editingSlot.capacity} />
                <p className="text-[12px] text-brand-blue mt-1">Current AI Forecast for this slot: ~{editingSlot.forecast || 0} students</p>
              </div>

              <div>
                <label className="block text-[14px] font-medium text-text-primary mb-2">Status</label>
                <div className="flex gap-3">
                  <button className={`flex-1 py-2 border rounded-lg text-[14px] font-medium ${editingSlot.status === 'Active' ? 'bg-slot-green-bg border-slot-green text-slot-green' : 'border-border-grey text-text-secondary'}`}>
                    Active
                  </button>
                  <button className={`flex-1 py-2 border rounded-lg text-[14px] font-medium ${editingSlot.status === 'Paused' ? 'bg-slot-amber-bg border-slot-amber text-slot-amber' : 'border-border-grey text-text-secondary'}`}>
                    Paused
                  </button>
                </div>
              </div>

              <div className="bg-surface-grey p-4 rounded-lg flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-brand-blue flex-shrink-0" />
                <div>
                  <h4 className="text-[14px] font-medium text-text-primary mb-1">Item Availability Override</h4>
                  <p className="text-[13px] text-text-secondary">By default, all menu items are available. Select specific items to restrict them for this slot.</p>
                  {/* Select would go here */}
                  <button className="mt-2 text-[13px] text-brand-blue font-medium">+ Select Items</button>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-border-grey flex gap-3 mt-6">
              <Button className="flex-1" onClick={() => setEditingSlot(null)}>Save Slot</Button>
              <Button variant="secondary" className="flex-1" onClick={() => setEditingSlot(null)}>Cancel</Button>
            </div>
          </Card>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-text-tertiary bg-surface-grey/50 rounded-xl border-2 border-dashed border-border-grey">
            <Clock className="w-12 h-12 mb-3 opacity-50" />
            <p className="font-medium">Select a slot to edit or create a new one.</p>
          </div>
        )}
      </div>

    </div>
  );
}
