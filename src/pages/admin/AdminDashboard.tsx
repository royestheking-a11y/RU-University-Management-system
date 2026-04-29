import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { 
  Users, 
  GraduationCap, 
  BookOpen, 
  CreditCard, 
  Activity,
  Calendar,
  Bell,
  FileCheck,
  ShieldAlert
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { db } from '../../services/mockData';

export function AdminDashboard() {
  const navigate = useNavigate();
  const user = db.getCurrentUser();
  const role = user.role;

  // Role Checks
  const isSuper = role === 'superadmin';
  const isAcademic = role === 'admin_academic' || isSuper;
  const isFinance = role === 'admin_finance' || isSuper;
  const isRegistrar = role === 'admin_registrar' || isSuper;
  const isDept = role === 'admin_dept' || isSuper;
  // Fallback for legacy admin
  const isLegacyAdmin = role === 'admin'; 

  // Dynamic Title
  const getRoleTitle = () => {
      switch(role) {
          case 'superadmin': return 'Super Admin Console';
          case 'admin_academic': return 'Academic Administration';
          case 'admin_finance': return 'Finance & Accounts';
          case 'admin_registrar': return 'Registrar Office';
          case 'admin_dept': return 'Department Administration';
          default: return 'Admin Dashboard';
      }
  };

  const allStats = [
    { 
        id: 'students',
        label: "Total Students", 
        value: "2,450", 
        change: "+12% from last term", 
        icon: Users, 
        color: "bg-blue-100 text-blue-700", 
        link: "/admin/students",
        visible: isAcademic || isRegistrar || isLegacyAdmin
    },
    { 
        id: 'faculty',
        label: "Faculty Members", 
        value: "145", 
        change: "+4 new hires", 
        icon: GraduationCap, 
        color: "bg-purple-100 text-purple-700", 
        link: "/admin/teachers",
        visible: isAcademic || isDept || isLegacyAdmin
    },
    { 
        id: 'courses',
        label: "Active Courses", 
        value: "86", 
        change: "12 pending approval", 
        icon: BookOpen, 
        color: "bg-orange-100 text-orange-700", 
        link: "/admin/courses",
        visible: isAcademic || isDept || isLegacyAdmin
    },
    { 
        id: 'revenue',
        label: "Revenue (Term)", 
        value: "৳ 4.2M", 
        change: "+8% vs target", 
        icon: CreditCard, 
        color: "bg-green-100 text-green-700", 
        link: "/admin/finance",
        visible: isFinance || isLegacyAdmin
    },
    {
        id: 'system',
        label: "System Health",
        value: "99.9%",
        change: "All systems operational",
        icon: Activity,
        color: "bg-red-100 text-red-700",
        link: "/superadmin/config",
        visible: isSuper
    }
  ];

  const visibleStats = allStats.filter(s => s.visible);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
           <h1 className="text-3xl font-bold tracking-tight text-gray-900">{getRoleTitle()}</h1>
           <p className="text-gray-500 mt-1">Welcome back, {user.name}. Here is your overview.</p>
        </div>
        <div className="flex gap-3">
           <Button variant="outline">
             <Calendar className="mr-2 h-4 w-4" /> Calendar
           </Button>
           {isSuper && (
               <Button className="bg-red-900 hover:bg-red-800">
                 <ShieldAlert className="mr-2 h-4 w-4" /> Emergency Lockdown
               </Button>
           )}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {visibleStats.map((stat, i) => (
          <Card key={i} className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => navigate(stat.link)}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between space-y-0 pb-2">
                <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                <div className={`p-2 rounded-full ${stat.color}`}>
                   <stat.icon className="h-4 w-4" />
                </div>
              </div>
              <div className="flex flex-col gap-1">
                 <div className="text-2xl font-bold">{stat.value}</div>
                 <p className="text-xs text-gray-500">{stat.change}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Recent Activities</CardTitle>
          </CardHeader>
          <CardContent>
             <div className="space-y-4">
               {[
                 { user: "Dr. Sarah Karim", action: "submitted grades for", target: "CSE471", time: "2 hours ago", role: 'academic' },
                 { user: "Md. Mizanur Rahman", action: "completed payment for", target: "Spring 2025", time: "4 hours ago", role: 'finance' },
                 { user: "Admin System", action: "generated admit cards for", target: "Batch 18", time: "5 hours ago", role: 'registrar' },
                 { user: "Registrar", action: "approved leave for", target: "Dr. Elias", time: "Yesterday", role: 'dept' },
               ].filter(item => {
                   if (isSuper || isLegacyAdmin) return true;
                   if (isFinance && item.role === 'finance') return true;
                   if (isAcademic && item.role === 'academic') return true;
                   if (isRegistrar && item.role === 'registrar') return true;
                   // Default show some
                   return true;
               }).map((item, k) => (
                 <div key={k} className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg transition-colors border border-transparent hover:border-gray-100">
                    <div className="h-9 w-9 rounded-full bg-gray-100 flex items-center justify-center">
                      <Users className="h-4 w-4 text-gray-500" />
                    </div>
                    <div className="flex-1">
                       <p className="text-sm font-medium text-gray-900">
                         <span className="font-bold">{item.user}</span> {item.action} <span className="font-bold text-[#800000]">{item.target}</span>
                       </p>
                       <p className="text-xs text-gray-500">{item.time}</p>
                    </div>
                 </div>
               ))}
             </div>
          </CardContent>
        </Card>

        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-2">
             {(isRegistrar || isLegacyAdmin || isSuper) && (
                 <Button variant="outline" className="justify-start h-auto py-3" onClick={() => navigate('/admin/students')}>
                    <div className="bg-blue-100 p-2 rounded mr-3">
                      <Users className="h-4 w-4 text-blue-700" />
                    </div>
                    <div className="text-left">
                       <div className="font-semibold text-gray-900">Admit Student</div>
                       <div className="text-xs text-gray-500">New admission entry</div>
                    </div>
                 </Button>
             )}
             
             {(isAcademic || isDept || isLegacyAdmin || isSuper) && (
                 <Button variant="outline" className="justify-start h-auto py-3" onClick={() => navigate('/admin/notices')}>
                    <div className="bg-orange-100 p-2 rounded mr-3">
                      <Bell className="h-4 w-4 text-orange-700" />
                    </div>
                    <div className="text-left">
                       <div className="font-semibold text-gray-900">Publish Notice</div>
                       <div className="text-xs text-gray-500">Global announcement</div>
                    </div>
                 </Button>
             )}

             {(isAcademic || isDept || isLegacyAdmin || isSuper) && (
                 <Button variant="outline" className="justify-start h-auto py-3" onClick={() => navigate('/admin/courses')}>
                    <div className="bg-purple-100 p-2 rounded mr-3">
                      <BookOpen className="h-4 w-4 text-purple-700" />
                    </div>
                    <div className="text-left">
                       <div className="font-semibold text-gray-900">Manage Sections</div>
                       <div className="text-xs text-gray-500">Assign faculty & rooms</div>
                    </div>
                 </Button>
             )}

             {(isFinance || isSuper) && (
                 <Button variant="outline" className="justify-start h-auto py-3" onClick={() => navigate('/admin/finance')}>
                    <div className="bg-green-100 p-2 rounded mr-3">
                      <CreditCard className="h-4 w-4 text-green-700" />
                    </div>
                    <div className="text-left">
                       <div className="font-semibold text-gray-900">Approve Payments</div>
                       <div className="text-xs text-gray-500">Review transactions</div>
                    </div>
                 </Button>
             )}

             {(isRegistrar || isSuper) && (
                 <Button variant="outline" className="justify-start h-auto py-3" onClick={() => navigate('/admin/applications')}>
                    <div className="bg-cyan-100 p-2 rounded mr-3">
                      <FileCheck className="h-4 w-4 text-cyan-700" />
                    </div>
                    <div className="text-left">
                       <div className="font-semibold text-gray-900">Process Certificates</div>
                       <div className="text-xs text-gray-500">Issue official docs</div>
                    </div>
                 </Button>
             )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
