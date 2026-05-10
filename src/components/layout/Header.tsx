"use client";

import React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { ShoppingCart } from 'lucide-react';

export function Header() {
  const pathname = usePathname();
  const router = useRouter();

  // Mock cart items count
  const cartItemsCount = 0;

  const getPageTitle = () => {
    if (pathname.includes('/home')) return 'Choose Your Slot';
    if (pathname.includes('/menu')) return "Today's Menu";
    if (pathname.includes('/cart')) return 'Your Order';
    if (pathname.includes('/cafepass')) return 'CafePass';
    if (pathname.includes('/my-orders')) return 'My Orders';
    if (pathname.includes('/profile')) return 'Profile';
    return 'CaféQ';
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border-grey h-[60px] px-4 flex items-center justify-between">
      {/* Left: Logo */}
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => router.push('/home')}>
        <div className="w-8 h-8 bg-brand-blue text-white rounded-[8px] flex items-center justify-center text-[14px] font-bold">
          CF
        </div>
        <span className="text-[18px] font-semibold text-brand-blue tracking-tight hidden sm:block">CaféQ</span>
      </div>

      {/* Desktop Navigation Links */}
      <div className="hidden md:flex items-center gap-6 absolute left-1/2 -translate-x-1/2">
        <button onClick={() => router.push('/home')} className={`text-[14px] font-medium transition-colors ${pathname.includes('/home') ? 'text-brand-blue' : 'text-text-secondary hover:text-text-primary'}`}>Home</button>
        <button onClick={() => router.push('/menu')} className={`text-[14px] font-medium transition-colors ${pathname.includes('/menu') ? 'text-brand-blue' : 'text-text-secondary hover:text-text-primary'}`}>Menu</button>
        <button onClick={() => router.push('/my-orders')} className={`text-[14px] font-medium transition-colors ${pathname.includes('/my-orders') ? 'text-brand-blue' : 'text-text-secondary hover:text-text-primary'}`}>My Orders</button>
        <button onClick={() => router.push('/profile')} className={`text-[14px] font-medium transition-colors ${pathname.includes('/profile') ? 'text-brand-blue' : 'text-text-secondary hover:text-text-primary'}`}>Profile</button>
      </div>
      <div className="md:hidden absolute left-1/2 -translate-x-1/2">
        <h1 className="text-[16px] font-semibold text-text-primary">{getPageTitle()}</h1>
      </div>

      {/* Right: Cart */}
      <div 
        className="relative cursor-pointer w-10 h-10 flex items-center justify-center"
        onClick={() => router.push('/cart')}
      >
        <ShoppingCart className="w-6 h-6 text-text-primary" />
        {cartItemsCount > 0 && (
          <div className="absolute top-1 right-0 w-4 h-4 bg-danger-red rounded-full flex items-center justify-center border-2 border-white">
            <span className="text-[10px] text-white font-bold">{cartItemsCount}</span>
          </div>
        )}
      </div>
    </header>
  );
}
