import React from 'react';
import { Wallet } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Card, CardContent } from '../../../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../../components/ui/table';
import studentImage from 'figma:asset/42d3f7ed17648e3ebbe70d92f296be321f322c9e.png';

// Mock Data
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

const bankAccounts = [
  { name: "Al-Arafah Islami Bank Ltd", account: "1851020002303" },
  { name: "Midland Bank Ltd", account: "0002-1050003643" },
  { name: "BRAC Bank Ltd", account: "1507200853926001" },
  { name: "Prime Bank Ltd", account: "20731050002617" },
  { name: "Dhaka Bank Ltd", account: "0206150000001033" },
  { name: "Shahjalal Islami Bank Ltd", account: "401313100000030" },
];

export function MoneyReceipts() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 bg-white p-4 rounded-lg shadow-sm border border-gray-100">
        <Wallet className="h-6 w-6 text-gray-700" />
        <h1 className="text-xl font-bold text-gray-900">Money Receipt</h1>
      </div>

      {/* Student Info Card */}
      <Card className="border-none shadow-sm overflow-hidden">
        <CardContent className="p-0">
          <div className="flex flex-col md:flex-row min-h-[280px]">
            {/* Left Side - Profile */}
            <div className="md:w-[35%] bg-purple-50/50 p-8 flex flex-col items-center justify-center text-center border-b md:border-b-0 md:border-r border-purple-100">
              <div className="h-32 w-32 rounded-full p-1 border-4 border-white shadow-sm mb-4 bg-white">
                <img 
                  src={studentImage}
                  alt={studentInfo.name} 
                  className="h-full w-full rounded-full object-cover"
                />
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-1">{studentInfo.name}</h2>
              <p className="text-sm text-gray-600 mb-1">Code: {studentInfo.code}</p>
              <p className="text-xs text-gray-500 max-w-[200px] leading-relaxed">
                {studentInfo.program}
              </p>
            </div>

            {/* Right Side - Details */}
            <div className="md:w-[65%] p-8 bg-white flex flex-col justify-center">
              <div className="grid md:grid-cols-2 gap-y-8 gap-x-12">
                <div className="col-span-2">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-2">Student Address</label>
                  <div className="bg-gray-50 p-3 rounded-md w-full md:w-3/4">
                    <p className="font-medium text-gray-800 text-sm">{studentInfo.address}</p>
                  </div>
                </div>
                
                <div>
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1">Student Contact</label>
                  <p className="font-medium text-gray-800">{studentInfo.contact}</p>
                </div>

                <div>
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1">Student Email</label>
                  <p className="font-medium text-gray-800">{studentInfo.email}</p>
                </div>

                <div>
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1">Paying Semester</label>
                  <p className="font-medium text-gray-800">{studentInfo.semester}</p>
                </div>

                <div>
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1">Total Due</label>
                  <p className="font-bold text-blue-600 text-xl">
                    {studentInfo.totalDue.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Payment Input Section */}
      <Card className="border-none shadow-sm">
        <CardContent className="p-12 flex flex-col items-center justify-center space-y-6">
          <div className="w-full max-w-md space-y-2">
            <label className="text-sm font-bold text-gray-800">
              Amount you want to pay in bank<span className="text-red-500">*</span>
            </label>
            <Input 
              className="h-12 border-gray-200 bg-white"
            />
          </div>
          
          <Button className="bg-gray-100 text-gray-300 hover:bg-gray-200 hover:text-gray-400 font-bold px-8 py-6 text-lg w-full max-w-sm rounded-lg shadow-none">
            Download Money Receipt
          </Button>
        </CardContent>
      </Card>

      {/* Bank Information Table */}
      <Card className="border-none shadow-sm overflow-hidden">
        <div className="bg-[#A855F7] py-4 px-6">
          <h3 className="text-white font-bold text-lg">Bank Information</h3>
        </div>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-gray-100">
              <TableRow className="hover:bg-gray-100 border-none">
                <TableHead className="font-bold text-gray-600 uppercase text-xs tracking-wider pl-8 h-12">Bank Name</TableHead>
                <TableHead className="font-bold text-gray-600 uppercase text-xs tracking-wider h-12">Account Number</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bankAccounts.map((bank, index) => (
                <TableRow 
                  key={index} 
                  className={`border-b border-gray-50 hover:bg-gray-50/80 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'}`}
                >
                  <TableCell className="pl-8 py-4 text-gray-700 font-medium">{bank.name}</TableCell>
                  <TableCell className="py-4 font-bold text-gray-900">{bank.account}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
