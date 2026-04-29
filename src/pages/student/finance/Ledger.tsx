import React, { useState } from 'react';
import { ChevronDown, Menu, Settings, Maximize, RotateCcw, Search, Bell, User } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../components/ui/select';
import { Card } from '../../../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../../components/ui/table';
import studentImage from 'figma:asset/42d3f7ed17648e3ebbe70d92f296be321f322c9e.png';

// Mock Data
interface Transaction {
  id: number;
  semester: string;
  paidDate: string;
  chartOfAccounts: string;
  paymentDetails: {
    mode: string;
    details: string[];
  };
  debit: number | null;
  credit: number | null;
}

const transactions: Transaction[] = [
  {
    id: 1,
    semester: 'Fall 2025',
    paidDate: '24 Oct 2025',
    chartOfAccounts: 'Fee > Tuition Fee',
    paymentDetails: {
      mode: 'Written',
      details: [
        'Details: Total Credits: 13.0',
        'CSE343: 14, Credits: 3.0, Type: Regular',
        'MAT241: 13, Credits: 3.0, Type: Regular',
        'CSE421: 5, Credits: 3.0, Type: Regular',
        'CSE422: 3, Credits: 1.0, Type: Regular',
        'CSE365: 7, Credits: 3.0, Type: Regular'
      ]
    },
    debit: 23400.00,
    credit: null
  },
  {
    id: 2,
    semester: 'Fall 2025',
    paidDate: '24 Oct 2025',
    chartOfAccounts: 'Fee > Laboratory Fee',
    paymentDetails: {
      mode: 'Written',
      details: ['Details: Laboratory fee for semester Fall', '2025']
    },
    debit: 2000.00,
    credit: null
  },
  {
    id: 3,
    semester: 'Fall 2025',
    paidDate: '24 Oct 2025',
    chartOfAccounts: 'Fee > Activity Fee',
    paymentDetails: {
      mode: 'Written',
      details: ['Details: Activity fee for semester Fall', '2025']
    },
    debit: 1500.00,
    credit: null
  },
  {
    id: 4,
    semester: 'Fall 2025',
    paidDate: '10 Nov 2025',
    chartOfAccounts: 'Fee > Tuition Fee',
    paymentDetails: {
      mode: 'Bkash Payment',
      details: [
        'Payment Method: bKash PGW',
        'bKash Account: 01625691870',
        'bKash TRX ID: 9XA73NYXYB',
        'TRN ID: 2023200010063_BPG0FC691'
      ]
    },
    debit: null,
    credit: 10760.00
  },
  {
    id: 5,
    semester: 'Fall 2025',
    paidDate: '03 Dec 2025',
    chartOfAccounts: 'Fee > Tuition Fee',
    paymentDetails: {
      mode: 'Bkash Payment',
      details: [
        'Payment Method: bKash PGW',
        'bKash Account: 01625691870',
        'bKash TRX ID: CL33Q739H8',
        'TRN ID: 2023200010063_BPGWa619d'
      ]
    },
    debit: null,
    credit: 8070.00
  },
  {
    id: 6,
    semester: 'Fall 2025',
    paidDate: '04 Jan 2026',
    chartOfAccounts: 'Fee > Insurance Premium',
    paymentDetails: {
      mode: 'Written',
      details: ['Details: Charge for Insurance Premium']
    },
    debit: 100.00,
    credit: null
  },
  {
    id: 7,
    semester: 'Fall 2025',
    paidDate: '07 Jan 2026',
    chartOfAccounts: 'Fee > Transportation Fee',
    paymentDetails: {
      mode: 'Written',
      details: ['Details: Transportation fee for the', 'remaining days of semester Fall 2025']
    },
    debit: 150.00,
    credit: null
  }
];

export function Ledger() {
  const [semester, setSemester] = useState('Fall 2025');

  const formatCurrency = (val: number | null) => {
    if (val === null) return '-';
    return val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  return (
    <div className="min-h-screen bg-[#1a1f2e] text-slate-900 font-sans -m-6 p-6">
      {/* Dark Header Strip matching screenshot */}
      <div className="flex justify-between items-center mb-8 px-4">
        <div className="flex items-center gap-4">
          {/* Menu icon placeholder if needed */}
        </div>
        <h1 className="text-3xl font-bold text-white tracking-wide">Student Ledger</h1>
        <div className="flex items-center gap-4">
          {/* Right side icons placeholder if needed */}
        </div>
      </div>

      {/* Main Content Card */}
      <div className="max-w-[1400px] mx-auto bg-white rounded-xl shadow-2xl overflow-hidden min-h-[800px]">
        {/* Student Info Header */}
        <div className="p-8 border-b border-gray-100 flex justify-between items-start">
          <div className="flex gap-6">
            <div className="h-24 w-24 rounded-full overflow-hidden border-2 border-purple-100 shadow-sm">
              <img 
                src={studentImage}
                alt="Student Profile" 
                className="h-full w-full object-cover"
              />
            </div>
            <div className="space-y-1 pt-1">
              <h2 className="text-xl font-bold text-gray-900">Md. Mizanur Rahman</h2>
              <p className="text-gray-700 font-bold">2023200010063</p>
              <p className="text-gray-600 text-sm">BSc in CSE (Diploma Students)</p>
              <p className="text-gray-600 text-sm">Batch: 18</p>
            </div>
          </div>
          
          <div className="text-right space-y-1 pt-2">
            <div className="grid grid-cols-[100px_auto] gap-2 text-sm">
               <span className="text-gray-500 text-left">From Date</span>
               <span className="font-medium text-gray-800">: 01 January 2002</span>
               
               <span className="text-gray-500 text-left">To Date</span>
               <span className="font-medium text-gray-800">: 12 January 2026</span>
               
               <span className="text-gray-500 text-left">Generate Date</span>
               <span className="font-medium text-gray-800">: 12 January 2026</span>
            </div>
          </div>
        </div>

        {/* Purple Stats Bar */}
        <div className="px-8 py-6">
          <div className="grid grid-cols-4 gap-4">
            <div className="relative">
                <div className="absolute -top-3 left-4 bg-[#A855F7] text-white text-[10px] font-bold px-3 py-1 rounded-full z-10">
                    Select a semester
                </div>
                <Select value={semester} onValueChange={setSemester}>
                    <SelectTrigger className="w-full h-12 border-purple-200 bg-purple-50/50 text-purple-900 font-bold rounded-xl focus:ring-purple-500">
                        <SelectValue placeholder="Select Semester" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="Fall 2025">Fall 2025</SelectItem>
                        <SelectItem value="Summer 2025">Summer 2025</SelectItem>
                        <SelectItem value="Spring 2025">Spring 2025</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            
            <div className="relative">
                <div className="absolute -top-3 left-0 right-0 mx-auto w-fit bg-[#A855F7] text-white text-[10px] font-bold px-4 py-1 rounded-full z-10">
                    Outstanding Amount
                </div>
                <div className="w-full h-12 flex items-center justify-center border border-purple-100 bg-white text-gray-900 font-bold rounded-full shadow-sm">
                    -8,320.00
                </div>
            </div>

            <div className="relative">
                <div className="absolute -top-3 left-0 right-0 mx-auto w-fit bg-[#A855F7] text-white text-[10px] font-bold px-4 py-1 rounded-full z-10">
                    Semester Paid Percentage
                </div>
                <div className="w-full h-12 flex items-center justify-center border border-purple-100 bg-purple-50 text-purple-700 font-bold rounded-full shadow-sm">
                    69.36%
                </div>
            </div>

            <div className="relative">
                 <div className="absolute -top-3 left-0 right-0 mx-auto w-fit bg-[#A855F7] text-white text-[10px] font-bold px-4 py-1 rounded-full z-10">
                    Total Paid Percentage
                </div>
                <div className="w-full h-12 flex items-center justify-center border border-purple-100 bg-purple-50 text-purple-700 font-bold rounded-full shadow-sm">
                    95.81%
                </div>
            </div>
          </div>
        </div>

        {/* Ledger Table */}
        <div className="px-8 pb-12">
            <Table>
                <TableHeader>
                    <TableRow className="border-b border-gray-200 hover:bg-transparent">
                        <TableHead className="w-[100px] font-bold text-gray-800">Semester</TableHead>
                        <TableHead className="w-[120px] font-bold text-gray-800">Paid Date</TableHead>
                        <TableHead className="w-[200px] font-bold text-gray-800">Chart of Accounts</TableHead>
                        <TableHead className="font-bold text-gray-800">Payment Details</TableHead>
                        <TableHead className="text-right font-bold text-gray-800 w-[120px]">Debit</TableHead>
                        <TableHead className="text-right font-bold text-gray-800 w-[120px]">Credit</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {transactions.map((tx) => (
                        <TableRow key={tx.id} className="border-b border-gray-100 align-top hover:bg-gray-50/50">
                            <TableCell className="py-4 text-gray-600 font-medium align-top text-xs">{tx.semester}</TableCell>
                            <TableCell className="py-4 text-gray-600 font-medium align-top text-xs">{tx.paidDate}</TableCell>
                            <TableCell className="py-4 text-gray-800 font-medium align-top text-xs">{tx.chartOfAccounts}</TableCell>
                            <TableCell className="py-4 text-gray-600 text-[11px] align-top">
                                <div className="space-y-0.5">
                                    <p className="font-bold text-gray-800">Pay Mode: {tx.paymentDetails.mode}</p>
                                    {tx.paymentDetails.details.map((line, idx) => (
                                        <p key={idx} className="leading-relaxed">{line}</p>
                                    ))}
                                </div>
                            </TableCell>
                            <TableCell className="py-4 text-right text-gray-800 font-medium align-top text-xs">
                                {tx.debit !== null ? formatCurrency(tx.debit) : '-'}
                            </TableCell>
                            <TableCell className="py-4 text-right text-gray-800 font-medium align-top text-xs">
                                {tx.credit !== null ? formatCurrency(tx.credit) : '-'}
                            </TableCell>
                        </TableRow>
                    ))}

                    {/* Footer Rows */}
                    <TableRow className="border-0 hover:bg-transparent">
                         <TableCell colSpan={4} className="text-right font-bold text-gray-800 pt-6 pb-2 text-xs">Semester Total</TableCell>
                         <TableCell className="text-right font-bold text-gray-800 pt-6 pb-2 text-xs">27,150.00</TableCell>
                         <TableCell className="text-right font-bold text-gray-800 pt-6 pb-2 text-xs">18,830.00</TableCell>
                    </TableRow>
                    
                    <TableRow className="border-0 hover:bg-transparent">
                         <TableCell colSpan={5} className="text-right font-bold text-gray-800 py-1 text-xs">Semester Balance</TableCell>
                         <TableCell className="text-right font-bold text-gray-800 py-1 text-xs">8,320.00</TableCell>
                    </TableRow>

                    <TableRow className="border-0 hover:bg-transparent">
                         <TableCell colSpan={4} className="text-right font-bold text-gray-800 py-1 text-xs">Total During the Period</TableCell>
                         <TableCell className="text-right font-bold text-gray-800 py-1 text-xs">198,650.00</TableCell>
                         <TableCell className="text-right font-bold text-gray-800 py-1 text-xs">190,330.00</TableCell>
                    </TableRow>

                    <TableRow className="border-b-2 border-black hover:bg-transparent">
                         <TableCell colSpan={5} className="text-right font-bold text-gray-800 py-1 pb-4 text-xs">Closing Balance</TableCell>
                         <TableCell className="text-right font-bold text-gray-800 py-1 pb-4 text-xs">8,320.00</TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        </div>
      </div>
      
    </div>
  );
}
