"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';

export default function LoginScreen() {
  const router = useRouter();
  const [error, setError] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // For prototype, simulate success and redirect to /home
    router.push('/home');
  };

  return (
    <div className="min-h-screen bg-surface-grey flex flex-col items-center justify-center p-4">
      <Card className="w-full max-w-[400px] p-8 shadow-sm">
        {/* Logo & Tagline */}
        <div className="flex flex-col items-center mb-8">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-12 h-12 bg-brand-blue text-white rounded-xl flex items-center justify-center text-xl font-bold">
              CF
            </div>
            <h1 className="text-[28px] font-semibold text-brand-blue tracking-tight">CaféQ</h1>
          </div>
          <p className="text-text-secondary text-[15px]">Skip the queue. Pre-order your meal.</p>
        </div>

        <div className="border-t border-border-grey w-full mb-6" />

        {/* Google Login */}
        <button className="w-full bg-white border border-border-grey rounded-lg px-4 py-3 text-[15px] font-medium text-text-primary flex items-center justify-center gap-3 hover:bg-surface-grey transition-colors mb-6">
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          Continue with college Google account
        </button>

        <div className="relative flex items-center mb-6">
          <div className="flex-grow border-t border-border-grey"></div>
          <span className="flex-shrink-0 px-4 text-text-tertiary text-[13px] bg-white">or</span>
          <div className="flex-grow border-t border-border-grey"></div>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <Input 
            type="email" 
            placeholder="your.id@vnrvjiet.in" 
            required
          />
          <Input 
            type="password" 
            placeholder="Password" 
            required
          />
          
          <Button type="submit" fullWidth>
            Sign In
          </Button>

          {error && (
            <p className="text-danger-red text-[13px] text-center mt-1">Invalid credentials. Please try again.</p>
          )}
        </form>

        <div className="mt-4 text-center">
          <a href="#" className="text-brand-blue text-[14px] hover:underline">Forgot password?</a>
        </div>

        <div className="mt-8 text-center">
          <p className="text-text-tertiary text-[11px] font-medium uppercase tracking-wider mb-2">
            Vallurupalli Nageswara Rao Vignan Jyothi Institute of Engineering and Technology
          </p>
          <p className="text-text-tertiary text-[13px]">
            Use your official college email. Contact admin if you cannot log in.
          </p>
        </div>
      </Card>
    </div>
  );
}
