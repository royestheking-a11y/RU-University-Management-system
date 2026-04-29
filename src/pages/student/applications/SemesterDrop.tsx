import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  GraduationCap, 
  XCircle, 
  AlertTriangle 
} from 'lucide-react';
import { Card, CardContent } from '../../../components/ui/card';
import { Badge } from '../../../components/ui/badge';
import { Button } from '../../../components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../components/ui/select';
import { Textarea } from '../../../components/ui/textarea';
import { Label } from '../../../components/ui/label';
import { cn } from '../../../components/ui/utils';
import studentProfileImg from 'figma:asset/c21e32751fd282030c111dfa3baf74b0de317248.png';

export function SemesterDrop() {
  const [selectedSemester, setSelectedSemester] = useState('fall-2025');
  const [reason, setReason] = useState('');

  const studentInfo = {
    name: "Md. Mizanur Rahman",
    id: "2023200010063",
    program: "BSc in CSE (Diploma Students), Batch # 18",
    phone: "+8801625691878",
    email: "2023200010063@seu.edu.bd",
    enrolled: "Fall 2023"
  };

  const deadlines = [
    { title: "Course Add/Drop", date: "Nov 04, 2025", status: "passed" },
    { title: "Full Adjustment", date: "Nov 13, 2025", status: "passed" },
    { title: "Half Adjustment", date: "Nov 20, 2025", status: "passed" },
    { title: "Withdrawal (W Grade)", date: "Dec 21, 2025", status: "passed" },
  ];

  const courses = [
    {
      code: "CSE343.16",
      title: "Computer Architecture",
      credits: 3,
      type: "Regular",
      attendance: { present: 6, total: 8 },
      amount: 5400.00
    },
    {
      code: "CSE365.7",
      title: "Artificial Intelligence",
      credits: 3,
      type: "Regular",
      attendance: { present: 7, total: 9 },
      amount: 5400.00
    },
    {
      code: "CSE471.3",
      title: "Web and Internet Programming",
      credits: 3,
      type: "Regular",
      attendance: { present: 7, total: 8 },
      amount: 5400.00
    },
    {
      code: "CSE472.3",
      title: "Web and Internet Programming Lab",
      credits: 1,
      type: "Regular",
      attendance: { present: 5, total: 8 },
      amount: 1800.00
    },
    {
      code: "MAT241.13",
      title: "Complex Variables and Transforms (Laplace & Fourier)",
      credits: 3,
      type: "Regular",
      attendance: { present: 8, total: 9 },
      amount: 5400.00
    }
  ];

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto pb-10">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold text-gray-900">Semester Drop Application</h1>
        <p className="text-gray-500">Review your details and deadlines before submitting.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          {/* Profile Card */}
          <Card className="border-none shadow-sm overflow-hidden">
            <CardContent className="p-0">
              <div className="bg-white p-6 flex flex-col items-center text-center border-b border-gray-100">
                <div className="h-24 w-24 rounded-full p-1 border-2 border-gray-100 mb-4">
                  <img 
                    src={studentProfileImg} 
                    alt={studentInfo.name}
                    className="h-full w-full rounded-full object-cover"
                  />
                </div>
                <h2 className="text-xl font-bold text-gray-900">{studentInfo.name}</h2>
                <p className="text-sm text-gray-500 mb-3">ID: {studentInfo.id}</p>
                <Badge variant="secondary" className="bg-blue-50 text-blue-600 hover:bg-blue-50 font-normal px-3 py-1">
                  {studentInfo.program}
                </Badge>
              </div>
              <div className="bg-gray-50/50 p-6 space-y-4">
                <div className="flex items-center gap-3 text-sm">
                  <Phone className="h-4 w-4 text-gray-400" />
                  <span className="text-gray-500 w-20">Contact:</span>
                  <span className="font-medium text-blue-500">{studentInfo.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Mail className="h-4 w-4 text-gray-400" />
                  <span className="text-gray-500 w-20">Email:</span>
                  <span className="font-medium text-gray-900 truncate" title={studentInfo.email}>{studentInfo.email}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <GraduationCap className="h-4 w-4 text-gray-400" />
                  <span className="text-gray-500 w-20">Enrolled:</span>
                  <span className="font-medium text-gray-900">{studentInfo.enrolled}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Application Deadlines */}
          <Card className="border-none shadow-sm">
            <CardContent className="p-6">
              <h3 className="font-bold text-gray-900 mb-6">Application Deadlines</h3>
              <div className="space-y-4">
                {deadlines.map((deadline, index) => (
                  <div key={index} className="bg-red-50/50 rounded-lg p-4 flex items-start gap-4">
                    <XCircle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">{deadline.title}</p>
                      <p className="text-xs text-gray-500 mt-1">Deadline Passed on {deadline.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Course List */}
          <Card className="border-none shadow-sm">
            <CardContent className="p-6">
              <div className="mb-6">
                <label className="text-sm font-semibold text-gray-700 block mb-2">Reviewing Registration For</label>
                <Select value={selectedSemester} onValueChange={setSelectedSemester}>
                  <SelectTrigger className="w-[200px]">
                    <SelectValue placeholder="Select Semester" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="fall-2025">Fall 2025</SelectItem>
                    <SelectItem value="summer-2025">Summer 2025</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="border rounded-lg overflow-hidden">
                {/* Table Header */}
                <div className="grid grid-cols-12 bg-gray-50/50 p-4 text-xs font-bold text-gray-500 uppercase tracking-wider border-b">
                  <div className="col-span-6 pl-2">Course Details</div>
                  <div className="col-span-1 text-center">Credits</div>
                  <div className="col-span-2 text-center">Type</div>
                  <div className="col-span-1 text-center">Attendance</div>
                  <div className="col-span-2 text-right">Amount (BDT)</div>
                </div>

                {/* Table Body */}
                <div className="divide-y divide-gray-100">
                  {courses.map((course, idx) => (
                    <div key={idx} className="grid grid-cols-12 p-4 items-center hover:bg-gray-50/30 transition-colors">
                      <div className="col-span-6 pl-2">
                        <div className="font-bold text-gray-900 text-sm">{course.code}</div>
                        <div className="text-xs text-gray-500">{course.title}</div>
                      </div>
                      <div className="col-span-1 text-center text-sm text-gray-600">{course.credits}</div>
                      <div className="col-span-2 text-center text-sm text-gray-600">{course.type}</div>
                      <div className="col-span-1 text-center text-sm font-medium">
                        <span className={cn(
                          course.attendance.present / course.attendance.total < 0.8 ? "text-orange-500" : "text-green-600"
                        )}>
                          {course.attendance.present}
                        </span>
                        <span className="text-gray-400"> / {course.attendance.total}</span>
                      </div>
                      <div className="col-span-2 text-right text-sm font-medium text-gray-900">
                        {course.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Footer */}
                <div className="bg-gray-50 p-4 border-t space-y-2">
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Subtotal (Fees)</span>
                    <span className="font-medium">3,500.00</span>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-gray-200">
                    <span className="text-base font-bold text-gray-900">Grand Total (13 Credits)</span>
                    <span className="text-lg font-bold text-gray-900">26,900.00</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Submission Section */}
          <Card className="border-none shadow-sm">
            <CardContent className="p-6">
              <h3 className="font-bold text-gray-900 mb-4">Application Reason & Submission</h3>
              
              <div className="space-y-6">
                {/* Warning Box */}
                <div className="bg-orange-50 border border-orange-100 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2 text-orange-800 font-bold text-sm">
                    <AlertTriangle className="h-5 w-5" />
                    Consequences of Proceeding
                  </div>
                  <ul className="list-disc list-inside text-xs text-orange-700 space-y-1 ml-1">
                    <li>Dropping this semester may make you ineligible for any awards.</li>
                    <li>You may have to meet with the respective coordinator/chairman or academic office.</li>
                    <li>You will have to <span className="font-bold">pay the full tuition fee</span>.</li>
                    <li>You will receive a <span className="font-bold">'F' grade</span>.</li>
                  </ul>
                </div>

                {/* Reason Input */}
                <div className="space-y-2">
                  <Label htmlFor="reason" className="text-gray-900 font-semibold">Detailed Reason*</Label>
                  <Textarea 
                    id="reason"
                    placeholder="Please explain why you are dropping this semester..."
                    className="min-h-[120px]"
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                  />
                </div>

                {/* Action Button */}
                <div className="flex justify-end">
                  <Button className="bg-gray-200 text-gray-500 hover:bg-gray-300 min-w-[100px]" disabled={!reason}>
                    Apply
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

        </div>
      </div>
    </div>
  );
}
