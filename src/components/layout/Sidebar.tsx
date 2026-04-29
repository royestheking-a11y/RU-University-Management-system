import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  BookOpen, 
  CreditCard, 
  FileText, 
  User, 
  Settings,
  LogOut,
  Users,
  Bell,
  CheckSquare,
  List,
  IdCard,
  BarChart3,
  Book,
  GraduationCap,
  Star,
  DollarSign,
  Receipt,
  Tag,
  Wifi,
  Mail,
  Scale,
  Globe,
  RotateCcw,
  ArrowLeftRight,
  Ban,
  ChevronDown,
  Building2,
  Activity,
  Calendar,
  ShieldAlert,
  FileCheck
} from 'lucide-react';
import { cn } from '../ui/utils';
import { ScrollArea } from '../ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { useTheme } from '../../contexts/ThemeContext';
import { useAuth } from '../../contexts/AuthContext';

interface SidebarProps {
  isOpen: boolean;
  isMobile?: boolean;
}

type MenuItem = {
  type?: 'header' | 'item' | 'group';
  title: string;
  icon?: any;
  path?: string;
  subItems?: MenuItem[];
  badge?: string;
  id?: string;
};

export function Sidebar({ isOpen, isMobile = false }: SidebarProps) {
  const location = useLocation();
  const { user, login } = useAuth();
  const { layout } = useTheme();
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({
      'online-application': false
  });

  const toggleGroup = (groupId: string) => {
      setExpandedGroups(prev => ({
          ...prev,
          [groupId]: !prev[groupId]
      }));
  };

  const studentMenu: MenuItem[] = [
    { type: 'item', title: 'Dashboard', icon: LayoutDashboard, path: '/' },
    
    { type: 'header', title: 'LEARNING MANAGEMENT SYSTEM' },
    { type: 'item', title: 'Preregistration', icon: CheckSquare, path: '/academics/preregistration' },
    { type: 'item', title: 'Course Advising', icon: CheckSquare, path: '/academics/advising' },
    { type: 'item', title: 'Advising Table', icon: List, path: '/academics/advising-table' },
    { type: 'item', title: 'Registration History', icon: FileText, path: '/academics/registration-history' },
    { type: 'item', title: 'Admit-card', icon: IdCard, path: '/academics/admit-card' },
    { type: 'item', title: 'Grades', icon: BarChart3, path: '/academics/grades' },
    { type: 'item', title: 'Curriculum Details', icon: Book, path: '/academics/curriculum' },
    { type: 'item', title: 'Curriculum Analysis', icon: GraduationCap, path: '/academics/curriculum-analysis' },
    { type: 'item', title: 'Teaching Evaluation', icon: Star, path: '/academics/evaluation' },

    { type: 'header', title: 'ACCOUNTS' },
    { type: 'item', title: 'Student Ledger', icon: DollarSign, path: '/finance/ledger' },
    { type: 'item', title: 'Online Payment', icon: CreditCard, path: '/finance/payment' },
    { type: 'item', title: 'Money Receipt', icon: Receipt, path: '/finance/receipts' },
    { type: 'item', title: 'Tuition Fee Waiver', icon: Tag, path: '/finance/waivers' },

    { type: 'header', title: 'OTHER' },
    { type: 'item', title: 'RU WiFi', icon: Wifi, path: '/other/wifi' },
    { type: 'item', title: 'University Mail', icon: Mail, path: '/other/mail' },
    { type: 'item', title: 'Code of Conduct', icon: Scale, path: '/other/conduct' },

    { 
      type: 'group', 
      title: 'Online Application', 
      icon: Globe, 
      id: 'online-application',
      subItems: [
        { type: 'item', title: 'Readmission', icon: RotateCcw, path: '/applications/readmission' },
        { type: 'item', title: 'Course Drop', icon: Star, path: '/applications/course-drop' },
        { type: 'item', title: 'Semester Drop', icon: Star, path: '/applications/semester-drop' },
        { type: 'item', title: 'Course Waiver', icon: ArrowLeftRight, path: '/applications/course-waiver' },
        { type: 'item', title: 'Testimonial', icon: Star, path: '/applications/testimonial' },
        { type: 'item', title: 'Medium of Instruction', icon: Star, path: '/applications/moi' },
        { type: 'item', title: 'Migration Certificate', icon: Star, path: '/applications/migration' },
        { type: 'item', title: 'Incomplete Transcript', icon: Star, path: '/applications/incomplete-transcript' },
        { type: 'item', title: 'PVC and Transcript', icon: Star, path: '/applications/pvc-transcript' },
        { type: 'item', title: 'Certificate and Transcript', icon: Star, path: '/applications/cert-transcript' },
        { type: 'item', title: 'Certificate', icon: Star, path: '/applications/certificate' },
        { type: 'item', title: 'Additional Transcript', icon: Star, path: '/applications/add-transcript' },
        { type: 'item', title: 'Duplicate PVC', icon: Star, path: '/applications/duplicate-pvc' },
        { type: 'item', title: 'Duplicate Certificate', icon: Star, path: '/applications/duplicate-cert' },
        { type: 'item', title: 'Transfer Program', icon: ArrowLeftRight, path: '/applications/transfer' },
        { type: 'item', title: 'Cancel Studentship', icon: Ban, path: '/applications/cancel' },
        { type: 'item', title: 'Convocation', icon: GraduationCap, path: '/applications/convocation', badge: 'NEW' },
      ]
    },
  ];

  const instructorMenu: MenuItem[] = [
    { type: 'item', title: 'Dashboard', icon: LayoutDashboard, path: '/instructor' },
    { type: 'item', title: 'My Classes', icon: BookOpen, path: '/instructor/classes' },
    { type: 'item', title: 'Class Routine', icon: Calendar, path: '/instructor/routine' },
    { type: 'item', title: 'Advising', icon: CheckSquare, path: '/instructor/advising' },
    { type: 'item', title: 'Attendance', icon: Users, path: '/instructor/attendance' },
    { type: 'item', title: 'Grading', icon: FileText, path: '/instructor/grading' },
    { type: 'item', title: 'Class Content', icon: BookOpen, path: '/instructor/content' },
    { type: 'item', title: 'Profile', icon: User, path: '/instructor/profile' },
  ];

  // --- ADMIN MENUS ---

  // 1. Super Admin (System Owner)
  const superAdminMenu: MenuItem[] = [
      { type: 'item', title: 'Super Admin Dashboard', icon: ShieldAlert, path: '/admin' },
      { type: 'header', title: 'SYSTEM CONTROL' },
      { type: 'item', title: 'Audit Logs', icon: FileText, path: '/superadmin/audit' },
      { type: 'item', title: 'System Config', icon: Settings, path: '/superadmin/config' },
      { type: 'item', title: 'Access Control', icon: Users, path: '/admin/users' },
  ];

  // 2. Academic Admin
  const academicAdminMenu: MenuItem[] = [
      { type: 'item', title: 'Academic Dashboard', icon: LayoutDashboard, path: '/admin' },
      { type: 'header', title: 'ACADEMIC MANAGEMENT' },
      { type: 'item', title: 'Programs', icon: Book, path: '/admin/programs' },
      { type: 'item', title: 'Courses', icon: BookOpen, path: '/admin/courses' },
      { type: 'item', title: 'Student List', icon: Users, path: '/admin/students' },
      { type: 'item', title: 'Teacher List', icon: GraduationCap, path: '/admin/teachers' },
      { type: 'item', title: 'Results Publishing', icon: Activity, path: '/admin/results' },
      { type: 'item', title: 'Faculty Evaluation', icon: Star, path: '/admin/evaluation' },
  ];

  // 3. Finance Admin
  const financeAdminMenu: MenuItem[] = [
      { type: 'item', title: 'Finance Dashboard', icon: LayoutDashboard, path: '/admin' },
      { type: 'header', title: 'FINANCIAL CONTROL' },
      { type: 'item', title: 'Student Ledgers', icon: Users, path: '/admin/students' },
      { type: 'item', title: 'Fee Structures', icon: DollarSign, path: '/admin/finance/fees' },
      { type: 'item', title: 'Waiver Requests', icon: Tag, path: '/admin/finance/waivers' },
      { type: 'item', title: 'Transactions', icon: Receipt, path: '/admin/finance' },
      { type: 'item', title: 'Payroll', icon: CreditCard, path: '/admin/finance/payroll' },
  ];

  // 4. Registrar Admin
  const registrarAdminMenu: MenuItem[] = [
      { type: 'item', title: 'Registrar Dashboard', icon: LayoutDashboard, path: '/admin' },
      { type: 'header', title: 'RECORDS OFFICE' },
      { type: 'item', title: 'Student Records', icon: Users, path: '/admin/students' },
      { type: 'item', title: 'Applications', icon: FileText, path: '/admin/applications' },
      { type: 'item', title: 'Certificates', icon: FileCheck, path: '/admin/certificates' },
      { type: 'item', title: 'Transcripts', icon: FileText, path: '/admin/transcripts' },
      { type: 'item', title: 'Migration', icon: ArrowLeftRight, path: '/admin/migration' },
  ];

   // 5. Dept Admin
  const deptAdminMenu: MenuItem[] = [
      { type: 'item', title: 'Dept Dashboard', icon: LayoutDashboard, path: '/admin' },
      { type: 'header', title: 'DEPARTMENT' },
      { type: 'item', title: 'My Faculty', icon: GraduationCap, path: '/admin/teachers' },
      { type: 'item', title: 'Course Offerings', icon: BookOpen, path: '/admin/courses' },
      { type: 'item', title: 'Notices', icon: Bell, path: '/admin/notices' },
  ];

  // Fallback for generic 'admin' role if it still exists (legacy)
  const legacyAdminMenu: MenuItem[] = [
      { type: 'item', title: 'Dashboard', icon: LayoutDashboard, path: '/admin' },
      { type: 'item', title: 'Students', icon: Users, path: '/admin/students' },
      { type: 'item', title: 'Teachers', icon: GraduationCap, path: '/admin/teachers' },
      { type: 'item', title: 'Finance', icon: CreditCard, path: '/admin/finance' },
  ];

  const getMenu = () => {
    switch (user?.role) {
      case 'student': return studentMenu;
      case 'instructor': return instructorMenu;
      case 'superadmin': return superAdminMenu;
      case 'admin_academic': return academicAdminMenu;
      case 'admin_finance': return financeAdminMenu;
      case 'admin_registrar': return registrarAdminMenu;
      case 'admin_dept': return deptAdminMenu;
      case 'admin': return legacyAdminMenu;
      default: return studentMenu;
    }
  };

  const menuItems = getMenu();

  const getLayoutClasses = () => {
    switch (layout) {
      case 'compact':
        return 'w-20';
      case 'dense':
        return 'bg-[#0f172a]';
      case 'futuristic':
        return 'bg-black border-r border-white/10';
      default:
        return 'bg-[#030213]';
    }
  };

  const isCompact = layout === 'compact';
  // On mobile, we always show the full sidebar content (it slides in/out), never the collapsed icon-only view
  const showExpanded = (isOpen || isMobile) && !isCompact;

  return (
    <aside 
      className={cn(
        "h-screen text-white transition-all duration-300 ease-in-out shadow-xl z-40 flex flex-col flex-shrink-0",
        getLayoutClasses(),
        // Desktop: Sticky behavior
        !isMobile && "sticky top-0",
        // Mobile: Fixed behavior with transform for visibility
        isMobile && "fixed left-0 top-0",
        // Width & Visibility Logic
        !isMobile && (showExpanded ? "w-72" : "w-20"),
        isMobile && (isOpen ? "w-72 translate-x-0" : "w-72 -translate-x-full")
      )}
    >
      {/* Sidebar Header / Logo */}
      <div className={cn("flex h-16 items-center justify-center border-b border-white/5 flex-shrink-0", getLayoutClasses())}>
        {showExpanded ? (
          <div className="text-xl font-bold tracking-wider flex items-center gap-2">
            <div className="h-8 w-8 bg-[#800000] rounded-lg flex items-center justify-center text-white">R</div>
            <span>RIZQARA</span>
          </div>
        ) : (
          <div className="text-xl font-bold bg-[#800000] h-8 w-8 rounded-lg flex items-center justify-center">R</div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto overflow-x-hidden custom-scrollbar">
        {/* User Profile Section (Student Only) */}
        {user?.role === 'student' && showExpanded && (
          <div className="flex flex-col items-center py-6 px-4">
             <div className="h-20 w-20 rounded-full border-2 border-purple-500 p-1 mb-3">
               <Avatar className="h-full w-full">
                 <AvatarImage src={user?.avatarUrl} />
                 <AvatarFallback>{user?.name?.charAt(0)}</AvatarFallback>
               </Avatar>
             </div>
             <h3 className="text-sm font-bold text-white">{user?.name}</h3>
             <p className="text-xs text-white/50">{user?.studentId || user?.email}</p>
          </div>
        )}

        <nav className="space-y-1 px-3 py-2 pb-6">
          {menuItems.map((item, index) => {
            if (item.type === 'header') {
               return showExpanded ? (
                 <div key={index} className="px-3 pt-6 pb-2 text-xs font-bold text-[#A78BFA] uppercase tracking-wider">
                   {item.title}
                 </div>
               ) : (
                 <div key={index} className="my-2 border-t border-white/10" />
               );
            }

            if (item.type === 'group' && item.subItems) {
               const isExpanded = item.id ? expandedGroups[item.id] : false;
               
               return (
                 <div key={index} className="space-y-1">
                   <div 
                     onClick={() => item.id && toggleGroup(item.id)}
                     className={cn(
                     "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-white/80 transition-colors cursor-pointer hover:bg-white/5 select-none",
                     !showExpanded && "justify-center"
                   )}>
                     <item.icon className="h-5 w-5 shrink-0" />
                     {showExpanded && (
                       <div className="flex flex-1 items-center justify-between">
                         <span>{item.title}</span>
                         <ChevronDown className={cn("h-4 w-4 text-white/40 transition-transform duration-200", isExpanded && "rotate-180")} />
                       </div>
                     )}
                   </div>
                   
                   {showExpanded && isExpanded && (
                     <div className="ml-4 space-y-1 border-l border-white/10 pl-3 animate-in slide-in-from-top-2 duration-200">
                       {item.subItems.map((sub, subIndex) => (
                         <Link
                           key={subIndex}
                           to={sub.path || '#'}
                           className={cn(
                             "flex items-center justify-between rounded-md px-3 py-2 text-sm text-white/60 hover:bg-white/5 hover:text-white transition-colors",
                             location.pathname === sub.path && "text-white font-medium bg-white/5"
                           )}
                         >
                           <div className="flex items-center gap-2">
                             {sub.icon && <sub.icon className="h-4 w-4 shrink-0" />}
                             <span>{sub.title}</span>
                           </div>
                           {sub.badge && (
                             <span className="bg-[#10B981] text-black text-[10px] font-bold px-1.5 rounded">{sub.badge}</span>
                           )}
                         </Link>
                       ))}
                     </div>
                   )}
                 </div>
               );
            }

            return (
              <Link
                key={index}
                to={item.path || '#'}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors relative group",
                  location.pathname === item.path 
                    ? "bg-[#ffffff15] text-white shadow-sm border-l-4 border-[#800000]" 
                    : "text-white/70 hover:bg-white/5 hover:text-white",
                  !showExpanded && "justify-center px-2"
                )}
              >
                <item.icon className={cn("h-5 w-5 shrink-0", location.pathname === item.path && "text-[#ffffff]")} />
                {showExpanded && <span>{item.title}</span>}
                {!showExpanded && (
                  <div className="absolute left-14 z-50 hidden rounded bg-black px-2 py-1 text-xs text-white group-hover:block whitespace-nowrap">
                    {item.title}
                  </div>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Section - Role Switcher (Dev Mode) */}
      <div className={cn("flex-shrink-0 w-full px-2 py-4 border-t border-white/5", getLayoutClasses())}>
        {showExpanded && (
            <div className="flex flex-wrap gap-1 justify-center">
                <button onClick={() => login('user-1')} className="h-2 w-2 rounded-full bg-green-500/50 hover:bg-green-500" title="Student"></button>
                <button onClick={() => login('user-2')} className="h-2 w-2 rounded-full bg-blue-500/50 hover:bg-blue-500" title="Instructor"></button>
                <button onClick={() => login('user-3')} className="h-2 w-2 rounded-full bg-red-600 hover:bg-red-500" title="Super Admin"></button>
                <button onClick={() => login('user-4')} className="h-2 w-2 rounded-full bg-yellow-500/50 hover:bg-yellow-500" title="Academic Admin"></button>
                <button onClick={() => login('user-5')} className="h-2 w-2 rounded-full bg-purple-500/50 hover:bg-purple-500" title="Finance Admin"></button>
                <button onClick={() => login('user-6')} className="h-2 w-2 rounded-full bg-cyan-500/50 hover:bg-cyan-500" title="Registrar Admin"></button>
            </div>
        )}
      </div>
    </aside>
  );
}
