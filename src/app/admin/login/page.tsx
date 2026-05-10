"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export default function AdminLogin() {
  const router = useRouter();
  const [error, setError] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/admin/dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-white">
      {/* Left Panel (Dark) */}
      <div className="md:w-[60%] bg-ticket-bg text-white flex flex-col justify-center p-8 md:p-16 relative overflow-hidden">
        {/* Subtle geometric pattern (mocked with simple shapes) */}
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-white/5 blur-3xl"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-brand-blue/20 blur-3xl"></div>
        
        <div className="relative z-10 max-w-lg">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-white text-ticket-bg rounded-xl flex items-center justify-center text-[18px] font-bold">
              CF
            </div>
            <h1 className="text-[32px] font-bold tracking-tight">CaféQ</h1>
          </div>
          <h2 className="text-[48px] font-bold leading-tight mb-4">Cafeteria Command Centre</h2>
          <p className="text-[18px] text-text-tertiary">Real-time queue management, AI demand forecasting, and inventory control.</p>
        </div>
      </div>

      {/* Right Panel (Light) */}
      <div className="md:w-[40%] flex flex-col justify-center p-8 md:p-16">
        <div className="w-full max-w-[360px] mx-auto">
          <h2 className="text-[28px] font-semibold text-text-primary mb-8">Admin Sign In</h2>
          
          <form onSubmit={handleLogin} className="flex flex-col gap-5">
            <div>
              <label className="block text-[14px] font-medium text-text-primary mb-2">Staff Email</label>
              <Input 
                type="email" 
                placeholder="admin@vnrvjiet.in" 
                required
                className="bg-surface-grey border-transparent focus:bg-white focus:border-brand-blue"
              />
            </div>
            <div>
              <label className="block text-[14px] font-medium text-text-primary mb-2">Password</label>
              <Input 
                type="password" 
                placeholder="••••••••" 
                required
                className="bg-surface-grey border-transparent focus:bg-white focus:border-brand-blue"
              />
            </div>
            
            <Button type="submit" fullWidth className="mt-2">
              Sign In
            </Button>

            {error && (
              <p className="text-danger-red text-[13px] text-center mt-1">Invalid credentials.</p>
            )}
          </form>
          
          <div className="mt-8 text-center border-t border-border-grey pt-6">
            <p className="text-text-tertiary text-[13px]">
              Access restricted to authorised staff only.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
