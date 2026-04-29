import React from 'react';
import { Mail } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { db } from '../../services/mockData';

export function UniversityMail() {
  const user = db.getCurrentUser();
  const studentId = "2023200010063"; // Mock ID based on screenshot
  const email = `${studentId}@seu.edu.bd`;

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4 relative overflow-hidden rounded-xl">
      {/* Background with pattern overlay simulation */}
      <div className="absolute inset-0 bg-[#1e293b] z-0">
        <div className="absolute inset-0 opacity-[0.03]" 
             style={{ 
               backgroundImage: `radial-gradient(#ffffff 1px, transparent 1px)`, 
               backgroundSize: '24px 24px' 
             }}>
        </div>
      </div>

      <div className="relative z-10 w-full max-w-3xl flex flex-col items-center text-center space-y-8">
        
        {/* Header Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-center gap-3">
            <Mail className="h-10 w-10 text-white fill-white stroke-slate-900" />
            <h1 className="text-4xl font-bold text-white tracking-tight">University Mail</h1>
          </div>
          <p className="text-slate-300 text-lg max-w-xl mx-auto font-medium">
            Your central hub for official communication and Google Workspace tools.
          </p>
        </div>

        {/* Email Status Card */}
        <Card className="w-full max-w-xl bg-slate-800/50 border-slate-700/50 backdrop-blur-sm shadow-2xl">
          <CardContent className="p-10 flex flex-col items-center justify-center space-y-2">
            <p className="text-slate-400 font-medium">Your University Email is active:</p>
            <p className="text-2xl md:text-3xl font-medium text-white tracking-wide">
              {email}
            </p>
          </CardContent>
        </Card>

        {/* Action Button */}
        <div>
          <Button 
            variant="secondary" 
            className="bg-white hover:bg-slate-100 text-slate-900 font-bold px-8 py-6 h-auto text-base shadow-lg hover:shadow-xl transition-all"
          >
            Reset Password
          </Button>
        </div>

      </div>
    </div>
  );
}
