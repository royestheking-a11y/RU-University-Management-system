import React from 'react';
import { db } from '../../services/mockData';
import { Card, CardContent, CardHeader } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../components/ui/table';
import { 
  BookOpen, 
  Users, 
  Clock, 
  CalendarCheck,
  User, 
  MapPin,
  ArrowRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const INSTRUCTOR_PROFILE = {
  name: "Dr. Sarah Karim",
  id: "INS-2023-001",
  department: "Department of CSE",
  designation: "Associate Professor",
  joiningDate: "Fall 2018",
  image: "https://images.unsplash.com/photo-1574281570877-bd815ebb50a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200",
  rating: 4.8,
  classesTaken: 42,
  totalClasses: 48
};

export function InstructorDashboard() {
  const navigate = useNavigate();
  // Get real sections for the instructor
  const sections = db.getSections().filter(s => s.instructorName === 'Dr. Sarah Karim');
  
  // Calculate total students across all sections
  const totalStudents = sections.reduce((acc, s) => acc + s.seatsOccupied, 0);

  // Stats
  const stats = [
    { label: "Assigned Courses", value: sections.length, subtext: "Active Sections", icon: BookOpen, color: "text-blue-500" },
    { label: "Total Students", value: totalStudents, subtext: "Enrolled Students", icon: Users, color: "text-orange-500" },
    { label: "Classes Today", value: 2, subtext: "Upcoming: CSE471.3", icon: Clock, color: "text-[#800000]" },
    { label: "Pending Tasks", value: 5, subtext: "Grading & Approval", icon: CalendarCheck, color: "text-red-500" },
  ];

  return (
    <div className="space-y-6 w-full max-w-[100vw] overflow-hidden animate-in fade-in duration-500">
      {/* Welcome Section */}
      <div className="mb-6 px-1">
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-gray-900">Welcome back, Professor!</h1>
        <p className="text-gray-500 flex items-center gap-2 mt-1 text-sm md:text-base">
          <span className="text-lg">🎓</span> Ready to inspire the next generation today?
        </p>
      </div>

      <div className="inline-block px-4 py-2 bg-gray-100 rounded-t-lg font-semibold text-gray-700 mx-1">
        Instructor Dashboard
      </div>

      <Tabs defaultValue="about" className="space-y-6 w-full">
        <TabsList className="bg-transparent h-auto p-0 rounded-none space-x-6 md:space-x-8 shadow-none border-none">
          <TabsTrigger 
            value="about" 
            className="rounded-none border-0 border-b-[3px] border-transparent data-[state=active]:border-b-[#800000] data-[state=active]:text-[#800000] data-[state=active]:shadow-none data-[state=active]:bg-transparent px-2 py-4 bg-transparent font-bold text-gray-400 hover:text-gray-600 transition-colors text-base shadow-none ring-0 focus:ring-0 focus-visible:ring-0 focus-visible:outline-none"
          >
            About
          </TabsTrigger>
          <TabsTrigger 
            value="courses" 
            className="rounded-none border-0 border-b-[3px] border-transparent data-[state=active]:border-b-[#800000] data-[state=active]:text-[#800000] data-[state=active]:shadow-none data-[state=active]:bg-transparent px-2 py-4 bg-transparent font-bold text-gray-400 hover:text-gray-600 transition-colors text-base shadow-none ring-0 focus:ring-0 focus-visible:ring-0 focus-visible:outline-none"
          >
            Assigned Courses
          </TabsTrigger>
          <TabsTrigger 
            value="schedule" 
            className="rounded-none border-0 border-b-[3px] border-transparent data-[state=active]:border-b-[#800000] data-[state=active]:text-[#800000] data-[state=active]:shadow-none data-[state=active]:bg-transparent px-2 py-4 bg-transparent font-bold text-gray-400 hover:text-gray-600 transition-colors text-base shadow-none ring-0 focus:ring-0 focus-visible:ring-0 focus-visible:outline-none"
          >
            Schedule
          </TabsTrigger>
        </TabsList>

        <TabsContent value="about" className="space-y-6">
          {/* Stats Cards */}
          <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <Card key={i} className="relative overflow-hidden shadow-sm border-gray-100 hover:shadow-md transition-shadow">
                <CardHeader className="flex flex-row items-start justify-end p-4 pb-0">
                  <stat.icon className="h-5 w-5 text-gray-400" />
                </CardHeader>
                <CardContent className="text-center p-6 pt-0">
                  <div className={`text-3xl md:text-4xl font-bold mb-2 ${stat.color}`}>{stat.value}</div>
                  <h3 className="text-sm font-semibold text-blue-600 mb-1">{stat.label}</h3>
                  <p className="text-xs text-gray-500 font-medium">{stat.subtext}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="rounded-lg overflow-hidden border bg-white shadow-sm flex flex-col md:flex-row">
             <div className="md:hidden bg-[#800000] text-white p-3 font-semibold text-center w-full">
               Instructor Information
             </div>
             
             <div className="grid md:grid-cols-2 w-full divide-y md:divide-y-0 md:divide-x">
               {/* Left: Profile Info */}
               <div className="flex flex-col">
                 <div className="hidden md:block bg-[#800000] text-white p-3 font-semibold text-center w-full">
                   Instructor Information
                 </div>
                 <div className="p-6">
                   <div className="flex flex-col items-center mb-6">
                     <div className="relative mb-4">
                        <Avatar className="h-24 w-24 border-4 border-[#800000]/10">
                          <AvatarImage src={INSTRUCTOR_PROFILE.image} alt={INSTRUCTOR_PROFILE.name} />
                          <AvatarFallback>SK</AvatarFallback>
                        </Avatar>
                     </div>
                     <h2 className="text-xl font-bold text-gray-900 text-center">{INSTRUCTOR_PROFILE.name}</h2>
                     <p className="text-sm text-gray-600 font-medium text-center">{INSTRUCTOR_PROFILE.designation}</p>
                     <p className="text-sm text-gray-500 text-center">{INSTRUCTOR_PROFILE.department}</p>
                     <Button 
                        className="mt-4 bg-[#800000] hover:bg-[#600000] w-full max-w-xs rounded-full"
                        onClick={() => navigate('/instructor/profile')}
                     >
                       <User className="mr-2 h-4 w-4" /> View Full Profile
                     </Button>
                   </div>
                   
                   <div className="space-y-2 text-sm w-full">
                     {[
                       ["Employee ID", INSTRUCTOR_PROFILE.id],
                       ["Department", INSTRUCTOR_PROFILE.department],
                       ["Designation", INSTRUCTOR_PROFILE.designation],
                       ["Joining Date", INSTRUCTOR_PROFILE.joiningDate],
                     ].map(([label, value]) => (
                       <div key={label} className="grid grid-cols-3 py-2 border-b last:border-0 border-gray-50">
                         <span className="font-semibold text-gray-600 col-span-1">{label}</span>
                         <span className="col-span-2 text-gray-900 font-medium text-right md:text-left">{value}</span>
                       </div>
                     ))}
                   </div>
                 </div>
               </div>

               {/* Right: Stats & Performance */}
               <div className="flex flex-col">
                  <div className="p-4 md:p-6 bg-gray-50/50 flex-1">
                     <div className="rounded-lg border bg-white shadow-sm overflow-hidden h-full">
                       <div className="bg-[#800000]/10 text-[#800000] p-3 font-semibold text-center">
                         Teaching Performance
                       </div>
                       <div className="p-8 flex flex-col items-center justify-center text-center">
                         <div className="text-5xl font-bold text-[#800000] mb-2">{INSTRUCTOR_PROFILE.rating}</div>
                         <div className="flex gap-1 text-yellow-400 mb-2">
                           {'★'.repeat(5)}
                         </div>
                         <p className="text-sm text-gray-500">Average Student Rating</p>
                         
                         <div className="mt-6 w-full space-y-3">
                           <div className="flex justify-between text-xs font-medium">
                             <span>Classes Taken</span>
                             <span>{INSTRUCTOR_PROFILE.classesTaken}/{INSTRUCTOR_PROFILE.totalClasses}</span>
                           </div>
                           <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                             <div className="h-full bg-green-500 w-[87%]" />
                           </div>
                         </div>
                       </div>
                     </div>
                  </div>
               </div>
             </div>
          </div>
        </TabsContent>

        <TabsContent value="courses" className="space-y-6">
          <div className="rounded-lg overflow-hidden border bg-white shadow-sm">
             <div className="bg-[#800000] text-white p-3 font-semibold text-center">
               My Assigned Courses
             </div>
             <div className="overflow-x-auto">
               <Table>
                 <TableHeader>
                   <TableRow className="bg-gray-50 hover:bg-gray-50 border-b">
                     <TableHead className="font-semibold min-w-[150px]">Course</TableHead>
                     <TableHead className="font-semibold min-w-[100px]">Room</TableHead>
                     <TableHead className="font-semibold min-w-[100px]">Enrolled</TableHead>
                     <TableHead className="font-semibold min-w-[200px]">Schedule</TableHead>
                     <TableHead className="font-semibold text-right min-w-[100px]">Actions</TableHead>
                   </TableRow>
                 </TableHeader>
                 <TableBody>
                   {sections.map((section) => {
                     const course = db.getCourses().find(c => c.id === section.courseId);
                     return (
                      <TableRow key={section.id}>
                        <TableCell className="py-4">
                          <div className="font-bold text-gray-900">{course?.code}</div>
                          <div className="text-sm text-gray-500">{course?.title}</div>
                        </TableCell>
                        <TableCell className="py-4">
                          <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4 text-gray-400" />
                            <span className="font-medium">{section.room}</span>
                          </div>
                        </TableCell>
                        <TableCell className="py-4">
                          <div className="flex items-center gap-2">
                            <Users className="h-4 w-4 text-gray-400" />
                            <span className="font-medium">{section.seatsOccupied}</span>
                          </div>
                        </TableCell>
                        <TableCell className="py-4 font-semibold text-xs text-gray-700 uppercase">
                          {section.schedule}
                        </TableCell>
                        <TableCell className="py-4 text-right">
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="text-[#800000] border-[#800000]/20 hover:bg-[#800000]/5 gap-2"
                            onClick={() => navigate('/instructor/classes')}
                          >
                            Manage <ArrowRight className="h-3 w-3" />
                          </Button>
                        </TableCell>
                      </TableRow>
                     );
                   })}
                 </TableBody>
               </Table>
             </div>
          </div>
        </TabsContent>
        
        <TabsContent value="schedule" className="space-y-6">
           <Card>
             <CardHeader>
               <div className="flex justify-between items-center">
                 <h3 className="text-lg font-bold">Weekly Schedule</h3>
                 <Button variant="outline" size="sm">Export</Button>
               </div>
             </CardHeader>
             <CardContent>
                <div className="space-y-4">
                  {sections.map(section => {
                    const course = db.getCourses().find(c => c.id === section.courseId);
                    return (
                      <div key={section.id} className="flex flex-col sm:flex-row sm:items-center p-4 border rounded-lg bg-gray-50 gap-4 sm:gap-0">
                        <Clock className="h-5 w-5 text-[#800000] mr-4 hidden sm:block" />
                        <div className="flex-1">
                           <div className="flex items-center gap-2 mb-1 sm:hidden">
                              <Clock className="h-4 w-4 text-[#800000]" />
                              <span className="font-bold text-sm">{section.schedule}</span>
                           </div>
                          <p className="font-bold hidden sm:block">{section.schedule}</p>
                          <p className="text-sm text-gray-600">{course?.code} - {course?.title}</p>
                          <p className="text-xs text-gray-500">Room: {section.room}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
             </CardContent>
           </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
