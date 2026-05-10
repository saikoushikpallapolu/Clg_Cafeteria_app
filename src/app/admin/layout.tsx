"use client";

import React, { useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutGrid, ReceiptText, Clock, UtensilsCrossed, ScanLine, BarChart3, Users, Settings, LogOut, Menu, Bell, X } from 'lucide-react';
import { useStore } from '@/store/useStore';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { adminStall, setAdminStall } = useStore();

  // If we are on the admin login page, don't show the layout
  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  const navItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutGrid },
    { name: 'Live Orders', path: '/admin/orders', icon: ReceiptText },
    { name: 'Slot Management', path: '/admin/slots', icon: Clock },
    { name: 'Menu Management', path: '/admin/menu', icon: UtensilsCrossed },
    { name: 'QR Scanner', path: '/admin/scan', icon: ScanLine },
    { name: 'Analytics', path: '/admin/analytics', icon: BarChart3 },
    { name: 'User Management', path: '/admin/users', icon: Users },
    { name: 'Settings', path: '/admin/settings', icon: Settings },
  ];

  const getPageTitle = () => {
    const item = navItems.find(i => pathname.includes(i.path));
    return item ? item.name : 'Admin Console';
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-white border-r border-border-grey">
      {/* Sidebar Header */}
      <div className="p-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-blue text-white rounded-xl flex items-center justify-center text-[16px] font-bold">
            CF
          </div>
          <div>
            <div className="text-[18px] font-bold text-brand-blue leading-none">CaféQ</div>
            <div className="text-[11px] font-semibold text-text-tertiary tracking-widest uppercase mt-1">Admin</div>
          </div>
        </div>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 px-4 py-2 space-y-1">
        {navItems.map(item => {
          const isActive = pathname.includes(item.path);
          return (
            <button
              key={item.name}
              onClick={() => {
                router.push(item.path);
                setMobileOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-[15px] font-medium transition-colors ${
                isActive 
                  ? 'bg-brand-blue-light text-brand-blue border-l-4 border-brand-blue' 
                  : 'text-text-secondary hover:bg-surface-grey hover:text-text-primary'
              }`}
            >
              <item.icon className={`w-5 h-5 ${isActive ? 'text-brand-blue' : 'text-text-tertiary'}`} />
              {item.name}
            </button>
          );
        })}
      </nav>

      {/* Sidebar Footer */}
      <div className="p-4 border-t border-border-grey">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-brand-blue text-white rounded-full flex items-center justify-center font-semibold">
            AM
          </div>
          <div>
            <div className="text-[14px] font-medium text-text-primary">Admin Manager</div>
            <div className="text-[12px] text-text-secondary">Manager Role</div>
          </div>
        </div>
        <button 
          onClick={() => router.push('/admin/login')}
          className="w-full flex items-center gap-2 text-danger-red hover:bg-slot-red-bg px-4 py-2 rounded-lg text-[14px] font-medium transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-surface-grey overflow-hidden">
      
      {/* Desktop Sidebar */}
      <div className="hidden lg:block w-[260px] h-full flex-shrink-0">
        <SidebarContent />
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* Mobile Sidebar */}
      <div className={`fixed inset-y-0 left-0 w-[260px] bg-white z-50 transform transition-transform duration-200 lg:hidden ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <button 
          className="absolute top-4 right-4 p-2 text-text-secondary hover:bg-surface-grey rounded-full"
          onClick={() => setMobileOpen(false)}
        >
          <X className="w-5 h-5" />
        </button>
        <SidebarContent />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        
        {/* Top Header */}
        <header className="h-[70px] bg-white border-b border-border-grey flex items-center justify-between px-4 lg:px-8 flex-shrink-0">
          <div className="flex items-center gap-4">
            <button className="lg:hidden p-2 -ml-2 text-text-secondary hover:bg-surface-grey rounded-lg" onClick={() => setMobileOpen(true)}>
              <Menu className="w-6 h-6" />
            </button>
            <h1 className="text-[20px] font-semibold text-text-primary hidden sm:block">{getPageTitle()}</h1>
          </div>
          
          <div className="flex items-center gap-4 lg:gap-6">
            {/* Stall Selector Dropdown */}
            <select 
              className="bg-surface-grey border border-border-grey rounded-lg px-3 py-1.5 text-[14px] font-medium text-text-primary focus:outline-none focus:border-brand-blue"
              value={adminStall}
              onChange={(e) => setAdminStall(e.target.value)}
            >
              <option>All Stalls</option>
              <option>Maggie</option>
              <option>French Fries</option>
              <option>Frankie</option>
              <option>Softie</option>
              <option>Chinese Fast Food</option>
              <option>Fruit Juices & Milkshakes</option>
              <option>Sandwiches, Pizzas & Burgers</option>
              <option>Waffles</option>
              <option>Kirana, Puffs, Samosas</option>
            </select>

            <div className="text-[14px] text-text-secondary hidden md:block">
              {new Date().toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}
            </div>
            
            <button className="relative p-2 text-text-secondary hover:bg-surface-grey rounded-full transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-2 w-2 h-2 bg-danger-red rounded-full"></span>
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          {children}
        </main>

      </div>
    </div>
  );
}
