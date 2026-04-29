import React, { useState } from 'react';
import { db } from '../../../services/mockData';
import { Card, CardContent } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '../../../components/ui/avatar';
import { Trash2, Plus, CreditCard } from 'lucide-react';
import { Label } from '../../../components/ui/label';

export function MakePayment() {
  const user = db.getCurrentUser();
  const [amount, setAmount] = useState('');
  const [selectedMethod, setSelectedMethod] = useState<'bkash' | 'ssl'>('bkash');

  // Mock Data from image
  const studentInfo = {
    name: "Md. Mizanur Rahman",
    code: "2023200010063", 
    program: "BSc in CSE (Diploma Students), Batch # 18",
    address: "13no. Road,Dhanmondi-27",
    contact: "+8801625691878",
    email: "2023200010063@seu.edu.bd",
    semester: "Fall 2025",
    totalDue: 8320.00
  };

  const savedAccounts = [
    { id: 1, type: 'bKash', name: 'Md. Mizanur Rahman', number: '01625691878' }
  ];

  return (
    <div className="space-y-6 w-full max-w-4xl mx-auto px-1">
      <h1 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-8">Online Payment</h1>

      <Card className="border-none shadow-sm bg-white overflow-hidden">
        {/* Header Section */}
        <div className="p-6 md:p-8 border-b border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
             <Avatar className="h-16 w-16 md:h-20 md:w-20 border-2 border-gray-100">
                <AvatarImage src={user.image} />
                <AvatarFallback>MR</AvatarFallback>
             </Avatar>
             <div className="text-center md:text-left">
                <h2 className="text-xl font-bold text-gray-900">{studentInfo.name}</h2>
                <p className="text-sm text-gray-500">Code: {studentInfo.code}</p>
                <p className="text-sm text-gray-500">{studentInfo.program}</p>
             </div>
          </div>
          <div className="text-center md:text-right">
             <div className="text-2xl md:text-3xl font-bold text-blue-600">৳ {studentInfo.totalDue.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
             <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">Total Due</p>
          </div>
        </div>

        <CardContent className="p-6 md:p-8 space-y-8 bg-[#F8FAFC]">
           {/* Payment Information */}
           <div className="bg-white rounded-lg border border-gray-100 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-6">Payment Information</h3>
              <div className="grid md:grid-cols-2 gap-y-6 gap-x-12">
                 <div>
                    <Label className="text-xs text-gray-500 font-normal">Student Address</Label>
                    <p className="font-bold text-gray-900 mt-1 text-sm md:text-base">{studentInfo.address}</p>
                 </div>
                 <div>
                    <Label className="text-xs text-gray-500 font-normal">Student Contact</Label>
                    <p className="font-bold text-gray-900 mt-1 text-sm md:text-base">{studentInfo.contact}</p>
                 </div>
                 <div>
                    <Label className="text-xs text-gray-500 font-normal">Student Email</Label>
                    <p className="font-bold text-gray-900 mt-1 text-sm md:text-base">{studentInfo.email}</p>
                 </div>
                 <div>
                    <Label className="text-xs text-gray-500 font-normal">Paying Semester</Label>
                    <p className="font-bold text-gray-900 mt-1 text-sm md:text-base">{studentInfo.semester}</p>
                 </div>
              </div>
           </div>

           {/* Account Section */}
           <div className="bg-white rounded-lg border border-gray-100 p-6">
              <div className="flex items-center gap-2 mb-6">
                 <span className="text-pink-600 font-bold text-xl">bKash</span>
                 <span className="text-gray-900 font-bold text-xl">Account</span>
              </div>
              
              <div className="space-y-3">
                 {savedAccounts.map(acc => (
                    <div key={acc.id} className="flex flex-col md:flex-row items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-100 gap-4">
                       <div className="flex items-center gap-4">
                          <div className="text-center md:text-left">
                             <p className="font-bold text-gray-900 text-sm">{acc.name}</p>
                             <p className="text-gray-500 text-xs">{acc.number}</p>
                          </div>
                          <span className="bg-purple-100 text-purple-600 text-[10px] font-bold px-2 py-0.5 rounded-full">Self</span>
                       </div>
                       <div className="flex items-center gap-3 w-full md:w-auto">
                          <Button variant="ghost" size="icon" className="text-red-400 hover:text-red-600 hover:bg-red-50">
                             <Trash2 className="h-4 w-4" />
                          </Button>
                          <Button className="bg-purple-600 hover:bg-purple-700 text-white rounded-full px-6 h-8 text-xs font-bold w-full md:w-auto">
                             Pay
                          </Button>
                       </div>
                    </div>
                 ))}
                 
                 <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold h-12 rounded-lg">
                    <Plus className="mr-2 h-4 w-4" /> Add New Account
                 </Button>
              </div>
           </div>

           {/* Amount and Method */}
           <div className="bg-white rounded-lg border border-gray-100 p-8 flex flex-col items-center text-center">
              <div className="w-full max-w-md space-y-6">
                 <div className="space-y-2 text-left">
                    <Label htmlFor="amount" className="font-semibold text-gray-700">Amount you want to pay*</Label>
                    <Input 
                       id="amount" 
                       value={amount} 
                       onChange={(e) => setAmount(e.target.value)}
                       className="h-12 bg-gray-50 border-gray-200"
                    />
                 </div>

                 <div className="space-y-4">
                    <h4 className="font-bold text-gray-900">Choose a Payment Method</h4>
                    <div className="flex gap-4 justify-center">
                       <button 
                          onClick={() => setSelectedMethod('bkash')}
                          className={`h-12 w-32 rounded-lg border-2 flex items-center justify-center transition-all ${selectedMethod === 'bkash' ? 'border-pink-600 bg-pink-50' : 'border-gray-200 hover:border-pink-200'}`}
                       >
                          <span className="text-pink-600 font-bold italic text-lg">bKash</span>
                       </button>
                       <button 
                          onClick={() => setSelectedMethod('ssl')}
                          className={`h-12 w-32 rounded-lg border-2 flex items-center justify-center transition-all ${selectedMethod === 'ssl' ? 'border-blue-800 bg-blue-50' : 'border-gray-200 hover:border-blue-200'}`}
                       >
                          <span className="bg-blue-800 text-white font-bold text-xs px-2 py-1 rounded">SSLCOMMERZ</span>
                       </button>
                    </div>
                 </div>

                 <Button className="w-full md:w-auto md:min-w-[200px] h-12 bg-gray-100 text-gray-400 font-bold text-lg hover:bg-gray-200 hover:text-gray-600">
                    Proceed to Pay
                 </Button>
              </div>
           </div>
        </CardContent>
      </Card>
    </div>
  );
}
