"use client";

import React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Home, Utensils, ReceiptText, User } from 'lucide-react';

export function BottomNav() {
  const pathname = usePathname();
  const router = useRouter();

  const navItems = [
    { id: 'home', icon: Home, label: 'Slots', path: '/home' },
    { id: 'menu', icon: Utensils, label: 'Menu', path: '/menu' },
    { id: 'orders', icon: ReceiptText, label: 'My Orders', path: '/my-orders' },
    { id: 'profile', icon: User, label: 'Profile', path: '/profile' },
  ];

  return (
    <nav className="fixed bottom-0 w-full bg-white border-t border-border-grey pb-safe pt-2 px-4 z-50 md:hidden">
      <div className="flex justify-between items-center max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive = pathname.includes(item.path);
          // Only show label if active
          return (
            <button
              key={item.id}
              onClick={() => router.push(item.path)}
              className="flex flex-col items-center justify-center w-16 h-12"
            >
              <item.icon 
                className={`w-6 h-6 mb-1 ${isActive ? 'text-brand-blue' : 'text-text-tertiary'}`} 
              />
              {isActive && (
                <span className="text-[11px] font-medium text-brand-blue">
                  {item.label}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
