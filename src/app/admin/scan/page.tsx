"use client";

import React, { useEffect, useState } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { CheckCircle2, XCircle, Search } from 'lucide-react';
import { Card } from '@/components/ui/Card';

export default function QRScannerPage() {
  const [scanResult, setScanResult] = useState<any>(null);
  const [scanError, setScanError] = useState<string | null>(null);
  const [manualId, setManualId] = useState('');

  useEffect(() => {
    // We only want to initialize the scanner on the client side
    let scanner: Html5QrcodeScanner | null = null;
    
    // Slight delay to ensure the DOM element is ready
    const timer = setTimeout(() => {
      scanner = new Html5QrcodeScanner(
        "reader",
        { fps: 10, qrbox: { width: 250, height: 250 } },
        false
      );

      scanner.render(
        (decodedText) => {
          handleVerification(decodedText);
        },
        (error) => {
          // Ignore frequent scan errors when no QR is in frame
        }
      );
    }, 100);

    return () => {
      clearTimeout(timer);
      if (scanner) {
        scanner.clear().catch(e => console.error("Failed to clear scanner", e));
      }
    };
  }, []);

  const handleVerification = (code: string) => {
    // Mock verification logic
    if (code.includes('CF4472')) {
      setScanResult({
        name: 'Nikhil R.',
        items: '2× Chicken Biryani, 1× Lassi',
        slot: '12:30 PM'
      });
      setTimeout(() => setScanResult(null), 3000);
    } else {
      setScanError("Invalid QR code");
      setTimeout(() => setScanError(null), 2500);
    }
  };

  const handleManualVerify = (e: React.FormEvent) => {
    e.preventDefault();
    handleVerification(manualId);
    setManualId('');
  };

  return (
    <div className="max-w-xl mx-auto h-full flex flex-col">
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-border-grey flex-1 flex flex-col relative overflow-hidden">
        
        {/* Success Overlay */}
        {scanResult && (
          <div className="absolute inset-0 bg-success-green z-50 flex flex-col items-center justify-center text-white animate-in fade-in zoom-in duration-300">
            <CheckCircle2 className="w-24 h-24 mb-6" />
            <h2 className="text-[32px] font-bold mb-2">{scanResult.name}</h2>
            <div className="text-[18px] mb-2">{scanResult.items}</div>
            <div className="text-[16px] opacity-90 mb-8">Slot: {scanResult.slot}</div>
            <div className="bg-white text-success-green px-6 py-2 rounded-full font-bold tracking-widest">
              VERIFIED ✓
            </div>
          </div>
        )}

        {/* Error Overlay */}
        {scanError && (
          <div className="absolute inset-0 bg-danger-red z-50 flex flex-col items-center justify-center text-white animate-in fade-in zoom-in duration-300">
            <XCircle className="w-24 h-24 mb-6" />
            <h2 className="text-[24px] font-bold">{scanError}</h2>
          </div>
        )}

        <div className="text-center mb-4 pt-2">
          <h2 className="text-[18px] font-semibold text-text-primary">Scan CafePass</h2>
          <p className="text-[13px] text-text-secondary mt-1">Align QR code within the frame</p>
        </div>

        {/* Scanner Container */}
        <div className="flex-1 bg-surface-grey rounded-xl overflow-hidden relative border border-border-grey flex items-center justify-center min-h-[300px]">
          <div id="reader" className="w-full h-full"></div>
          {/* Custom style overrides for html5-qrcode are needed in a real app,
              for prototype we just let it render its default UI */}
        </div>

        {/* Manual Entry Fallback */}
        <div className="mt-6 border-t border-border-grey pt-6">
          <form onSubmit={handleManualVerify} className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-tertiary" />
              <input 
                type="text" 
                placeholder="Or enter Order ID manually"
                className="w-full bg-surface-grey border border-border-grey rounded-lg pl-9 pr-4 py-3 text-[14px] focus:outline-none focus:border-brand-blue"
                value={manualId}
                onChange={(e) => setManualId(e.target.value)}
              />
            </div>
            <button 
              type="submit"
              className="bg-brand-blue text-white px-6 rounded-lg font-medium text-[14px] hover:bg-brand-blue-mid transition-colors"
            >
              Verify
            </button>
          </form>
        </div>

      </div>

      {/* Recent Scans */}
      <div className="mt-6">
        <h3 className="text-[14px] font-semibold text-text-primary mb-3 px-2">Recent Scans</h3>
        <Card className="p-0 overflow-hidden shadow-sm">
          <div className="divide-y divide-border-grey">
            <div className="p-3 flex items-center justify-between hover:bg-surface-grey">
              <div>
                <div className="text-[14px] font-medium text-text-primary">Sneha M.</div>
                <div className="text-[12px] text-text-secondary">2× Biryani</div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[12px] text-text-tertiary">2 mins ago</span>
                <CheckCircle2 className="w-5 h-5 text-success-green" />
              </div>
            </div>
            <div className="p-3 flex items-center justify-between hover:bg-surface-grey">
              <div>
                <div className="text-[14px] font-medium text-text-primary">Unknown (CF1190)</div>
                <div className="text-[12px] text-text-secondary">Invalid QR</div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[12px] text-text-tertiary">15 mins ago</span>
                <XCircle className="w-5 h-5 text-danger-red" />
              </div>
            </div>
          </div>
        </Card>
      </div>

    </div>
  );
}
