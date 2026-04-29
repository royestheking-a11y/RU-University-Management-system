import React, { useState } from 'react';
import { Wifi, Copy, Check } from 'lucide-react';
import { Card, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { toast } from 'sonner@2.0.3';
import qrCodeImage from 'figma:asset/ff62f3927c641097f1f464bed0760b4d381027af.png';

export function WifiPage() {
  const [copied, setCopied] = useState(false);

  const ssid = "RU_STUDENTS";
  const password = "w3Lcome@ru";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(password);
      setCopied(true);
      toast.success("Password copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
      toast.error("Failed to copy password to clipboard");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] bg-transparent">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Campus WiFi</h1>
        <p className="text-muted-foreground mt-2">Scan the QR code to connect instantly</p>
      </div>

      <Card className="w-full max-w-sm overflow-hidden shadow-xl border-0">
        <CardContent className="p-0">
          {/* Top Section */}
          <div className="bg-white p-8 flex flex-col items-center gap-6">
            <div className="flex items-center gap-4">
              <h2 className="text-3xl font-bold text-slate-800">RU WiFi</h2>
              <Wifi className="h-10 w-10 text-slate-800" />
            </div>
            
            <div className="relative h-64 w-64">
              {/* QR Code Image */}
              <img 
                src={qrCodeImage} 
                alt="WiFi QR Code" 
                className="h-full w-full object-contain"
              />
            </div>
          </div>

          {/* Bottom Info Section */}
          <div className="bg-[#800000]/5 p-6 space-y-4">
            <div className="text-center">
              <div className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-1">SSID</div>
              <div className="text-lg font-medium text-slate-700">{ssid}</div>
            </div>

            <div className="h-px bg-[#800000]/20 w-full" />

            <div className="text-center relative">
              <div className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-1">PASSWORD</div>
              <div className="flex items-center justify-center gap-2">
                <span className="text-lg font-medium text-slate-700">{password}</span>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="h-6 w-6 text-slate-400 hover:text-slate-600 hover:bg-transparent"
                  onClick={handleCopy}
                >
                  {copied ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
