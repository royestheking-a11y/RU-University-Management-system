import React from 'react';
import { db } from '../../services/mockData';
import { Card, CardContent, CardHeader } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { Progress } from '../../components/ui/progress';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../components/ui/table';
import { 
  List, 
  BarChart, 
  CreditCard, 
  User, 
  TrendingUp, 
  Mail,
  Bell,
  Settings,
  Camera
} from 'lucide-react';
import { SettingsPanel } from '../../components/layout/SettingsPanel';
import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

// Brand Color: Maroon #800000

// Mock Data for Dashboard
const REGISTERED_COURSES = [
  {
    code: "CSE-121",
    name: "Structured Programming Language",
    faculty: {
      name: "Dr. Sarah Karim",
      email: "sarah.karim@example.com",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    schedule: "Sun, Tue (10:30 AM - 12:00 PM)"
  },
  {
    code: "MAT-101",
    name: "Differential Calculus",
    faculty: {
      name: "Prof. Rahman",
      email: "rahman@example.com",
      image: undefined
    },
    schedule: "Mon, Wed (02:00 PM - 03:30 PM)"
  },
  {
    code: "ENG-101",
    name: "English Foundation",
    faculty: {
      name: "Ms. Jennifer",
      email: "jennifer@example.com",
      image: undefined
    },
    schedule: "Sun, Tue (08:30 AM - 10:00 AM)"
  },
  {
     code: "PHY-101",
     name: "Physics I",
     faculty: {
         name: "Dr. Kabir",
         email: "kabir@example.com",
         image: undefined
     },
     schedule: "Mon, Wed (11:00 AM - 12:30 PM)"
  },
  {
      code: "CSE-101",
      name: "Introduction to Computer Science",
      faculty: {
          name: "Mr. Hasan",
          email: "hasan@example.com",
          image: undefined
      },
      schedule: "Thu (09:00 AM - 12:00 PM)"
  }
];

const ATTENDANCE_RECORDS = [
  {
    code: "CSE-121",
    name: "Structured Programming Language",
    percentage: 85,
    total: 20,
    present: 17,
    late: 2,
    sick: 0,
    absent: 1
  },
  {
    code: "MAT-101",
    name: "Differential Calculus",
    percentage: 95,
    total: 20,
    present: 19,
    late: 0,
    sick: 1,
    absent: 0
  },
  {
      code: "ENG-101",
      name: "English Foundation",
      percentage: 75,
      total: 18,
      present: 13,
      late: 1,
      sick: 0,
      absent: 4
  },
  {
      code: "PHY-101",
      name: "Physics I",
      percentage: 60,
      total: 20,
      present: 12,
      late: 0,
      sick: 4,
      absent: 4
  }
];

export function StudentDashboard() {
  const [openSettings, setOpenSettings] = useState(false);
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const currentUser = db.getCurrentUser();
  const [studentImage, setStudentImage] = useState(currentUser?.avatarUrl);

  const STUDENT_PROFILE = {
    name: currentUser?.name || "Student Name",
    id: "0232330005101663",
    code: currentUser?.studentId || "2023200010063",
    batch: currentUser?.batch || "18",
    program: currentUser?.program || "BSc in CSE (Diploma Students)",
    startingSemester: "Fall 2023",
    lastSemester: "Summer 2025",
    image: currentUser?.avatarUrl,
    growth: [
      { semester: "Summer 2024", gpa: 3.15 },
      { semester: "Fall 2024", gpa: 2.93 },
      { semester: "Spring 2025", gpa: 2.82 },
      { semester: "Summer 2025", gpa: 3.13 },
    ]
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setStudentImage(reader.result as string);
        toast.success("Profile photo updated successfully!");
      };
      reader.readAsDataURL(file);
    }
  };
  
  // Stats
  const stats = [
    { label: "Registered Course", value: 5, subtext: "Total: 13 Credits", icon: List, color: "text-orange-500" },
    { label: "Credits Completed", value: 74, subtext: "Attempted: 74 Credits", icon: BarChart, color: "text-[#800000]" },
    { label: "Due Amount", value: "৳ -8,320.00", subtext: "Due Amount", icon: CreditCard, color: "text-red-600" },
  ];

  return (
    <div className="space-y-4 w-full overflow-hidden">
      {/* Welcome Section */}
      <div className="mb-8 px-1">
        <h1 className="text-4xl font-extrabold tracking-tight text-[#1e293b]">Welcome back !</h1>
        <div className="flex items-center gap-2 mt-2 text-gray-400 text-sm md:text-base font-medium">
          <Bell className="h-5 w-5 fill-gray-400 text-gray-400" /> 
          Hey friend! Sending you lots of positive vibes for an incredibly wonderful day!
        </div>
      </div>

      {/* Dashboard Content */}
      <div className="bg-gray-50/30">
        <div className="inline-block px-6 py-2.5 bg-[#f1f5f9] text-[#1e293b] font-bold text-sm rounded-t-xl mx-0">
            Student Dashboard
        </div>
        
        <div className="bg-[#f8fafc] w-full min-h-[500px] border-t-0 relative">
            <Tabs defaultValue="about" className="w-full">
                <div className="flex items-center justify-between border-b border-gray-200 bg-[#f8fafc] px-2 md:px-6">
                    <TabsList className="bg-transparent h-auto p-0 rounded-none space-x-6 md:space-x-8 shadow-none border-none">
                        <TabsTrigger 
                            value="about" 
                            className="rounded-none border-0 border-b-[3px] border-transparent data-[state=active]:border-b-[#800000] data-[state=active]:text-[#800000] data-[state=active]:shadow-none data-[state=active]:bg-transparent px-2 py-4 bg-transparent font-bold text-gray-400 hover:text-gray-600 transition-colors text-base shadow-none ring-0 focus:ring-0 focus-visible:ring-0 focus-visible:outline-none"
                        >
                            About
                        </TabsTrigger>
                        <TabsTrigger 
                            value="registered" 
                            className="rounded-none border-0 border-b-[3px] border-transparent data-[state=active]:border-b-[#800000] data-[state=active]:text-[#800000] data-[state=active]:shadow-none data-[state=active]:bg-transparent px-2 py-4 bg-transparent font-bold text-gray-400 hover:text-gray-600 transition-colors text-base shadow-none ring-0 focus:ring-0 focus-visible:ring-0 focus-visible:outline-none"
                        >
                            Registered Courses
                        </TabsTrigger>
                        <TabsTrigger 
                            value="attendance" 
                            className="rounded-none border-0 border-b-[3px] border-transparent data-[state=active]:border-b-[#800000] data-[state=active]:text-[#800000] data-[state=active]:shadow-none data-[state=active]:bg-transparent px-2 py-4 bg-transparent font-bold text-gray-400 hover:text-gray-600 transition-colors text-base shadow-none ring-0 focus:ring-0 focus-visible:ring-0 focus-visible:outline-none"
                        >
                            Class Attendance
                        </TabsTrigger>
                    </TabsList>
                    
                    {/* Settings Button */}
                    <Button 
                        size="icon" 
                        className="bg-[#ef4444] hover:bg-[#dc2626] text-white rounded-md h-9 w-9 shadow-sm shrink-0 my-2"
                        onClick={() => setOpenSettings(true)}
                    >
                        <Settings className="h-5 w-5" />
                    </Button>
                </div>

                <div className="p-4 md:p-8">
                    <TabsContent value="about" className="space-y-8 mt-0 animate-in fade-in slide-in-from-bottom-2">
                        {/* Stats Cards */}
                        <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                            {stats.map((stat, i) => (
                            <Card key={i} className="relative overflow-hidden shadow-sm border-gray-100 hover:shadow-md transition-shadow bg-white">
                                <CardHeader className="flex flex-row items-start justify-end p-4 pb-0">
                                <stat.icon className="h-5 w-5 text-gray-300" />
                                </CardHeader>
                                <CardContent className="text-center p-6 pt-0">
                                <div className={`text-3xl md:text-4xl font-bold mb-2 ${stat.color}`}>{stat.value}</div>
                                <h3 className="text-sm font-semibold text-[#800000] mb-1">{stat.label}</h3>
                                <p className="text-xs text-gray-500 font-medium">{stat.subtext}</p>
                                </CardContent>
                            </Card>
                            ))}
                        </div>

                        <div className="rounded-xl overflow-hidden border border-gray-100 bg-white shadow-sm flex flex-col md:flex-row">
                             {/* Mobile Header for Info */}
                             <div className="md:hidden bg-[#800000] text-white p-3 font-semibold text-center w-full">
                               Basic Information
                             </div>
                             
                             <div className="grid md:grid-cols-2 w-full divide-y md:divide-y-0 md:divide-x border-gray-100">
                               {/* Left: Profile Info */}
                               <div className="flex flex-col">
                                  <div className="hidden md:block bg-[#800000] text-white p-3 font-semibold text-center w-full">
                                    Basic Information
                                  </div>
                                  <div className="p-6">
                                    <div className="flex flex-col items-center mb-6">
                                      <div className="relative mb-4 group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                                          <Avatar className="h-24 w-24 border-4 border-[#800000]/10">
                                            <AvatarImage src={studentImage} alt={STUDENT_PROFILE.name} />
                                            <AvatarFallback>MR</AvatarFallback>
                                          </Avatar>
                                          <div className="absolute bottom-0 right-0 p-1.5 bg-[#800000] text-white rounded-full hover:bg-[#600000] transition-colors shadow-lg">
                                            <Camera className="h-3 w-3" />
                                          </div>
                                          <input 
                                            type="file" 
                                            ref={fileInputRef} 
                                            className="hidden" 
                                            accept="image/*"
                                            onChange={handleImageUpload}
                                          />
                                      </div>
                                      <h2 className="text-xl font-bold text-gray-900 text-center">{STUDENT_PROFILE.name}</h2>
                                      <p className="text-sm text-gray-600 font-medium text-center">Batch: {STUDENT_PROFILE.batch}</p>
                                      <p className="text-sm text-gray-500 text-center">{STUDENT_PROFILE.program}</p>
                                      <Button 
                                        className="mt-4 bg-[#800000] hover:bg-[#600000] w-full max-w-xs rounded-full"
                                        onClick={() => navigate('/profile')}
                                      >
                                        <User className="mr-2 h-4 w-4" /> View full profile
                                      </Button>
                                    </div>
                                    
                                    <div className="space-y-2 text-sm w-full">
                                      {[
                                        ["Code", STUDENT_PROFILE.code],
                                        ["ID", STUDENT_PROFILE.id],
                                        ["Program", STUDENT_PROFILE.program],
                                        ["Starting Sem.", STUDENT_PROFILE.startingSemester],
                                        ["Last Semester", STUDENT_PROFILE.lastSemester],
                                      ].map(([label, value]) => (
                                        <div key={label} className="grid grid-cols-3 py-2 border-b last:border-0 border-gray-50">
                                          <span className="font-semibold text-gray-600 col-span-1">{label}</span>
                                          <span className="col-span-2 text-gray-900 font-medium text-right md:text-left">{value}</span>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                               </div>

                               {/* Right: Adviser & Growth */}
                               <div className="flex flex-col">
                                  {/* Adviser */}
                                  <div className="p-4 md:p-6 bg-gray-50/30 flex-1">
                                     <div className="rounded-lg border bg-white shadow-sm overflow-hidden h-full flex flex-col">
                                       <div className="bg-[#800000]/10 text-[#800000] p-3 font-semibold text-center border-b border-[#800000]/10">
                                         Adviser
                                       </div>
                                       <div className="p-8 flex flex-col items-center justify-center text-center flex-grow min-h-[200px]">
                                         <div className="h-12 w-12 rounded-full bg-[#800000]/10 flex items-center justify-center mb-4">
                                           <User className="h-6 w-6 text-[#800000]" />
                                         </div>
                                         <h3 className="text-lg font-bold text-gray-900">No Adviser Decided Yet!</h3>
                                         <p className="text-sm text-gray-500 mt-2">
                                           Your adviser information will appear here very soon.
                                         </p>
                                       </div>
                                     </div>
                                  </div>

                                  {/* Growth */}
                                  <div className="p-4 md:p-6 pt-0 bg-gray-50/30">
                                     <div className="bg-[#800000]/5 rounded-lg p-4 border border-[#800000]/10">
                                       <div className="flex items-center justify-between mb-4">
                                         <h3 className="font-semibold text-[#800000] flex items-center gap-2">
                                           Your Growth <TrendingUp className="h-4 w-4" />
                                         </h3>
                                         <span className="text-[#800000] text-xs">▼</span>
                                       </div>
                                       <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-2 text-center">
                                         {STUDENT_PROFILE.growth.map((item, idx) => (
                                           <div key={idx} className={`space-y-1 ${idx !== STUDENT_PROFILE.growth.length - 1 ? 'md:border-r border-[#800000]/10' : ''}`}>
                                             <div className="text-lg font-bold text-gray-700">{item.gpa}</div>
                                             <div className="text-[10px] text-[#800000] font-medium">{item.semester}</div>
                                           </div>
                                         ))}
                                       </div>
                                     </div>
                                  </div>
                               </div>
                             </div>
                        </div>
                    </TabsContent>

                    <TabsContent value="registered" className="space-y-6 mt-0 animate-in fade-in slide-in-from-bottom-2">
                        <div className="rounded-xl overflow-hidden border border-gray-100 bg-white shadow-sm">
                            <div className="bg-[#800000] text-white p-3 font-semibold text-center">
                            Registered Courses
                            </div>
                            <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                <TableRow className="bg-gray-50 hover:bg-gray-50 border-b">
                                    <TableHead className="font-semibold min-w-[150px]">Course</TableHead>
                                    <TableHead className="font-semibold min-w-[200px]">Faculty</TableHead>
                                    <TableHead className="font-semibold min-w-[200px]">Schedule</TableHead>
                                </TableRow>
                                </TableHeader>
                                <TableBody>
                                {REGISTERED_COURSES.map((course) => (
                                    <TableRow key={course.code}>
                                    <TableCell className="py-4">
                                        <div className="font-bold text-gray-900">{course.code}</div>
                                        <div className="text-sm text-gray-500">{course.name}</div>
                                    </TableCell>
                                    <TableCell className="py-4">
                                        <div className="flex items-center gap-3">
                                        <Avatar className="h-10 w-10">
                                            <AvatarImage src={course.faculty.image || undefined} />
                                            <AvatarFallback>{course.faculty.name.substring(1,3)}</AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <div className="font-medium text-sm text-gray-900">{course.faculty.name}</div>
                                            <div className="flex items-center text-xs text-gray-500 gap-1">
                                            <Mail className="h-3 w-3" /> {course.faculty.email}
                                            </div>
                                        </div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="py-4 font-semibold text-xs text-gray-700 uppercase">
                                        {course.schedule}
                                    </TableCell>
                                    </TableRow>
                                ))}
                                </TableBody>
                            </Table>
                            </div>
                        </div>
                    </TabsContent>

                    <TabsContent value="attendance" className="space-y-6 mt-0 animate-in fade-in slide-in-from-bottom-2">
                        <div className="rounded-xl overflow-hidden border border-gray-100 bg-white shadow-sm">
                            <div className="bg-[#800000] text-white p-3 font-semibold text-center">
                            Class Attendance Record
                            </div>
                            <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                <TableRow className="bg-gray-50 hover:bg-gray-50 border-b">
                                    <TableHead className="font-semibold min-w-[250px]">Course</TableHead>
                                    <TableHead className="font-semibold text-center min-w-[80px]">Total</TableHead>
                                    <TableHead className="font-semibold text-center min-w-[80px]">Present</TableHead>
                                    <TableHead className="font-semibold text-center min-w-[80px]">Late</TableHead>
                                    <TableHead className="font-semibold text-center min-w-[80px]">Sick</TableHead>
                                    <TableHead className="font-semibold text-center min-w-[80px]">Absent</TableHead>
                                </TableRow>
                                </TableHeader>
                                <TableBody>
                                {ATTENDANCE_RECORDS.map((record) => (
                                    <TableRow key={record.code}>
                                    <TableCell className="py-4">
                                        <div className="font-bold text-gray-900">{record.code}</div>
                                        <div className="text-sm text-gray-500 mb-2">{record.name}</div>
                                        <div className="flex items-center gap-2">
                                        <span className="text-xs text-[#800000] font-medium whitespace-nowrap">Attendance Percentage</span>
                                        <Progress value={record.percentage} className="h-1.5 w-24 bg-[#800000]/10 [&>div]:bg-[#800000]" />
                                        <span className={`text-xs font-bold px-1.5 py-0.5 rounded-full ${
                                            record.percentage >= 80 ? 'bg-green-100 text-green-700' :
                                            record.percentage >= 70 ? 'bg-yellow-100 text-yellow-700' :
                                            'bg-red-100 text-red-700'
                                        }`}>
                                            {record.percentage}%
                                        </span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-center font-semibold">{record.total}</TableCell>
                                    <TableCell className="text-center font-semibold">{record.present}</TableCell>
                                    <TableCell className="text-center font-semibold">{record.late}</TableCell>
                                    <TableCell className="text-center font-semibold">{record.sick}</TableCell>
                                    <TableCell className="text-center font-semibold">{record.absent}</TableCell>
                                    </TableRow>
                                ))}
                                </TableBody>
                            </Table>
                            </div>
                        </div>
                    </TabsContent>
                </div>
            </Tabs>
        </div>
      </div>
      <SettingsPanel open={openSettings} onOpenChange={setOpenSettings} />
    </div>
  );
}
