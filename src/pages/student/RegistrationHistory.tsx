import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../components/ui/table';
import { RefreshCw, Download, FileText } from 'lucide-react';

// Mock Data matching the image
const REGISTRATION_DATA = {
  semester: "Fall 2025",
  courses: [
    { id: 1, code: "CSE343.16", title: "Computer Architecture", faculty: "--", prevGrade: "--", credits: 3, type: "Regular", amount: 5400.00 },
    { id: 2, code: "CSE365.7", title: "Artificial Intelligence", faculty: "--", prevGrade: "--", credits: 3, type: "Regular", amount: 5400.00 },
    { id: 3, code: "CSE471.3", title: "Web and Internet Programming", faculty: "--", prevGrade: "--", credits: 3, type: "Regular", amount: 5400.00 },
    { id: 4, code: "CSE472.3", title: "Web and Internet Programming Lab", faculty: "--", prevGrade: "--", credits: 1, type: "Regular", amount: 1800.00 },
    { id: 5, code: "MAT241.13", title: "Complex Variables and Transforms (Laplace & Fourier)", faculty: "--", prevGrade: "--", credits: 3, type: "Regular", amount: 5400.00 },
  ],
  fees: [
    { label: "Activities Fee", amount: 1500.00 },
    { label: "Laboratory Fee", amount: 2000.00 },
  ],
  paymentDetails: [
    { label: "*** Amount need to pay as 1st installment @ 40% of total fees -", amount: 10760.00 },
    { label: "*** Amount need to pay as 2nd installment @ 30% of total fees -", amount: 8070.00 },
    { label: "*** Amount need to pay as 3rd installment @ 30% of total fees -", amount: 8070.00 },
  ]
};

export function RegistrationHistory() {
  const [semester, setSemester] = useState("Fall 2025");

  const totalCredits = REGISTRATION_DATA.courses.reduce((acc, curr) => acc + curr.credits, 0);
  const coursesTotal = REGISTRATION_DATA.courses.reduce((acc, curr) => acc + curr.amount, 0);
  const feesTotal = REGISTRATION_DATA.fees.reduce((acc, curr) => acc + curr.amount, 0);
  const grandTotal = coursesTotal + feesTotal;

  return (
    <div className="space-y-6 w-full max-w-[100vw] overflow-hidden px-1">
      {/* Header Section */}
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-gray-900">Registration History</h1>
        <p className="text-gray-500 flex items-center gap-2 text-sm md:text-base">
          <FileText className="h-4 w-4 text-[#800000]" />
          View your past registration details and payment breakdowns.
        </p>
      </div>

      {/* Controls Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-4 rounded-lg border border-gray-100 shadow-sm">
        <div className="w-full md:w-64">
          <Select value={semester} onValueChange={setSemester}>
            <SelectTrigger className="w-full bg-white border-gray-200">
              <SelectValue placeholder="Select Semester" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Fall 2025">Fall 2025</SelectItem>
              <SelectItem value="Summer 2025">Summer 2025</SelectItem>
              <SelectItem value="Spring 2025">Spring 2025</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <Button variant="secondary" className="bg-gray-600 text-white hover:bg-gray-700 w-full sm:w-auto">
            <RefreshCw className="mr-2 h-4 w-4" />
            Refresh Registration Status
          </Button>
          <Button className="bg-[#800000] hover:bg-[#600000] text-white w-full sm:w-auto">
            <Download className="mr-2 h-4 w-4" />
            Download Registration Form
          </Button>
        </div>
      </div>

      {/* Advised Sections Card */}
      <div className="rounded-lg overflow-hidden border border-gray-200 bg-white shadow-sm">
        <div className="bg-[#800000] text-white p-3 font-semibold text-center text-sm md:text-base">
          Advised Sections
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50 hover:bg-gray-50 border-b">
                <TableHead className="w-12 text-center font-semibold">#</TableHead>
                <TableHead className="font-semibold">Course Code</TableHead>
                <TableHead className="font-semibold min-w-[200px]">Course Title</TableHead>
                <TableHead className="font-semibold text-center">Faculty</TableHead>
                <TableHead className="font-semibold text-center">Previous Grade</TableHead>
                <TableHead className="font-semibold text-center">Credits</TableHead>
                <TableHead className="font-semibold text-center">Type</TableHead>
                <TableHead className="font-semibold text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {REGISTRATION_DATA.courses.map((course) => (
                <TableRow key={course.id}>
                  <TableCell className="text-center font-medium">{course.id}</TableCell>
                  <TableCell className="font-medium">{course.code}</TableCell>
                  <TableCell>{course.title}</TableCell>
                  <TableCell className="text-center text-gray-400">{course.faculty}</TableCell>
                  <TableCell className="text-center text-gray-400">{course.prevGrade}</TableCell>
                  <TableCell className="text-center">{course.credits}</TableCell>
                  <TableCell className="text-center">{course.type}</TableCell>
                  <TableCell className="text-right">{course.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</TableCell>
                </TableRow>
              ))}
              
              {/* Empty Spacer Row */}
              <TableRow className="h-4 border-0 hover:bg-transparent"><TableCell colSpan={8} /></TableRow>

              {/* Fees Rows */}
              {REGISTRATION_DATA.fees.map((fee, idx) => (
                 <TableRow key={`fee-${idx}`} className="hover:bg-transparent border-0">
                    <TableCell colSpan={6}></TableCell>
                    <TableCell className="text-right font-semibold text-gray-600">{fee.label}</TableCell>
                    <TableCell className="text-right font-medium">{fee.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</TableCell>
                 </TableRow>
              ))}

              <TableRow className="border-t-2 border-gray-100 bg-gray-50/50 font-bold">
                 <TableCell colSpan={5} className="text-right">Total Credits: {totalCredits}</TableCell>
                 <TableCell></TableCell>
                 <TableCell className="text-right">Total Amount</TableCell>
                 <TableCell className="text-right">{grandTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Payment Details Card */}
      <div className="rounded-lg overflow-hidden border border-gray-200 bg-white shadow-sm">
        <div className="bg-[#800000] text-white p-3 font-semibold text-center text-sm md:text-base">
          Payment Details
        </div>
        <div className="overflow-x-auto">
          <Table>
             <TableBody>
                {REGISTRATION_DATA.paymentDetails.map((detail, idx) => (
                   <TableRow key={idx} className="hover:bg-gray-50">
                      <TableCell className="font-medium text-gray-700 py-4 pl-6">{detail.label}</TableCell>
                      <TableCell className="text-right font-bold text-gray-900 py-4 pr-6">{detail.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</TableCell>
                   </TableRow>
                ))}
             </TableBody>
          </Table>
        </div>
      </div>

    </div>
  );
}
