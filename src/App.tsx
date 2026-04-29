import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { MainLayout } from './components/layout/MainLayout';
import { Login } from './pages/auth/Login';
import { Admission } from './pages/auth/Admission';

// Student Pages
import { StudentDashboard } from './pages/student/Dashboard';
import { Preregistration } from './pages/student/Preregistration';
import { Advising } from './pages/student/Advising';
import { AdvisingTable } from './pages/student/AdvisingTable';
import { AdmitCard } from './pages/student/AdmitCard';
import { Grades } from './pages/student/Grades';
import { Curriculum } from './pages/student/Curriculum';
import { CurriculumAnalysis } from './pages/student/CurriculumAnalysis';
import { Finance } from './pages/student/Finance';
import { Applications } from './pages/student/Applications';
import { TeachingEvaluation } from './pages/student/Evaluation';
import { Schedule } from './pages/student/Schedule';
import { CourseDetails } from './pages/student/CourseDetails';
import { Certificates } from './pages/student/Certificates';
import { RegistrationHistory } from './pages/student/RegistrationHistory';
import { WifiPage } from './pages/student/Wifi';
import { UniversityMail } from './pages/student/UniversityMail';
import { CodeOfConduct } from './pages/student/CodeOfConduct';
import { Readmission } from './pages/student/applications/Readmission';
import { CourseDrop } from './pages/student/applications/CourseDrop';
import { SemesterDrop } from './pages/student/applications/SemesterDrop';
import { Testimonial } from './pages/student/applications/Testimonial';
import { Profile } from './pages/student/Profile';

// Instructor Pages
import { InstructorDashboard } from './pages/instructor/InstructorDashboard';
import { InstructorClasses } from './pages/instructor/InstructorClasses';
import { Attendance } from './pages/instructor/Attendance';
import { InstructorProfile } from './pages/instructor/InstructorProfile';
import { Grading } from './pages/instructor/Grading';
import { CourseContent } from './pages/instructor/CourseContent';
import { InstructorAdvising } from './pages/instructor/Advising';
import { InstructorRoutine } from './pages/instructor/Routine';

// Admin Pages
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { StudentManagement } from './pages/admin/StudentManagement';
import { UserManagement } from './pages/admin/UserManagement';
import { TeacherManagement } from './pages/admin/TeacherManagement';
import { Courses } from './pages/admin/Courses';
import { Notices } from './pages/admin/Notices';
import { AdminFinance } from './pages/admin/Finance';
import { ResultApproval } from './pages/admin/ResultApproval';
import { FacultyEvaluation } from './pages/admin/FacultyEvaluation';
import { ApplicationsManagement } from './pages/admin/Applications';
import { DepartmentManagement } from './pages/admin/Departments';
import { Programs } from './pages/admin/Programs';

// Super Admin Pages
import { AuditLogs } from './pages/superadmin/AuditLogs';
import { SystemConfig } from './pages/superadmin/SystemConfig';

import { PlaceholderPage } from './pages/PlaceholderPage';
import { Toaster } from 'sonner';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import './styles/scrollbar.css';

function ProtectedLayout() {
  return (
    <MainLayout>
      <Outlet />
    </MainLayout>
  );
}

function AppRoutes() {
  const { user } = useAuth();
  
  if (!user) {
      // In a real app we might redirect here, but for now allow login page access
      // or handle unauthenticated state. 
      // The Routes logic below handles redirects if not logged in.
      return (
        <Routes>
             <Route path="/login" element={<Login />} />
             <Route path="/admission" element={<Admission />} />
             <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      )
  }

  const role = user.role;

  // Helper to check admin access
  const isAdmin = role === 'admin' || role === 'superadmin' || role.startsWith('admin_');

  return (
        <Routes>
          {/* Public Routes */}
        <Route path="/login" element={<Navigate to="/" replace />} />
        <Route path="/admission" element={<Admission />} />

        {/* Protected Routes */}
        <Route element={<ProtectedLayout />}>
            
            {/* Student Routes */}
            {role === 'student' && (
                <>
                    <Route path="/" element={<StudentDashboard />} />
                    <Route path="/academics/schedule" element={<Schedule />} />
                    <Route path="/academics/preregistration" element={<Preregistration />} />
                    <Route path="/academics/advising" element={<Advising />} />
                    <Route path="/academics/advising-table" element={<AdvisingTable />} />
                    <Route path="/academics/registration-history" element={<RegistrationHistory />} />
                    <Route path="/academics/grades" element={<Grades />} />
                    <Route path="/academics/curriculum" element={<Curriculum />} />
                    <Route path="/academics/curriculum-analysis" element={<CurriculumAnalysis />} />
                    <Route path="/academics/admit-card" element={<AdmitCard />} />
                    <Route path="/academics/evaluation" element={<TeachingEvaluation />} />
                    <Route path="/academics/certificates" element={<Certificates />} />
                    <Route path="/academics/courses" element={<PlaceholderPage title="My Courses List" />} />
                    <Route path="/academics/courses/:id" element={<CourseDetails />} />
                    
                    <Route path="/finance/*" element={<Finance />} />
                    <Route path="/applications" element={<Applications />} />
                    <Route path="/applications/readmission" element={<Readmission />} />
                    <Route path="/applications/course-drop" element={<CourseDrop />} />
                    <Route path="/applications/semester-drop" element={<SemesterDrop />} />
                    <Route path="/applications/testimonial" element={<Testimonial />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/other/wifi" element={<WifiPage />} />
                    <Route path="/other/mail" element={<UniversityMail />} />
                    <Route path="/other/conduct" element={<CodeOfConduct />} />
                </>
            )}

            {/* Instructor Routes */}
            {role === 'instructor' && (
                <>
                    <Route path="/" element={<Navigate to="/instructor" replace />} />
                    <Route path="/instructor" element={<InstructorDashboard />} />
                    <Route path="/instructor/classes" element={<InstructorClasses />} />
                    <Route path="/instructor/attendance" element={<Attendance />} />
                    <Route path="/instructor/grading" element={<Grading />} />
                    <Route path="/instructor/advising" element={<InstructorAdvising />} />
                    <Route path="/instructor/routine" element={<InstructorRoutine />} />
                    <Route path="/instructor/content" element={<CourseContent />} />
                    <Route path="/instructor/profile" element={<InstructorProfile />} />
                </>
            )}

            {/* SHARED ADMIN ROUTES (Dashboard is shared but content varies) */}
            {isAdmin && (
                 <>
                    <Route path="/" element={<Navigate to="/admin" replace />} />
                    <Route path="/admin" element={<AdminDashboard />} />
                 </>
            )}

            {/* 1. SUPER ADMIN SPECIFIC */}
            {role === 'superadmin' && (
                <>
                    <Route path="/superadmin/audit" element={<AuditLogs />} />
                    <Route path="/superadmin/config" element={<SystemConfig />} />
                    {/* Super Admin sees access control/users */}
                    <Route path="/admin/users" element={<UserManagement />} />
                </>
            )}

            {/* 2. ACADEMIC ADMIN */}
            {(role === 'superadmin' || role === 'admin_academic' || role === 'admin') && (
                <>
                    <Route path="/admin/programs" element={<Programs />} />
                    <Route path="/admin/results" element={<ResultApproval />} />
                    <Route path="/admin/evaluation" element={<FacultyEvaluation />} />
                </>
            )}

            {/* 3. FINANCE ADMIN */}
            {(role === 'superadmin' || role === 'admin_finance' || role === 'admin') && (
                <>
                    <Route path="/admin/finance" element={<AdminFinance />} />
                    <Route path="/admin/finance/*" element={<AdminFinance />} />
                </>
            )}

            {/* 4. REGISTRAR ADMIN */}
            {(role === 'superadmin' || role === 'admin_registrar' || role === 'admin') && (
                <>
                    <Route path="/admin/applications" element={<ApplicationsManagement />} />
                    <Route path="/admin/certificates" element={<ApplicationsManagement defaultTab="certificates" />} />
                    <Route path="/admin/transcripts" element={<ApplicationsManagement defaultTab="transcripts" />} />
                    <Route path="/admin/migration" element={<ApplicationsManagement defaultTab="migration" />} />
                </>
            )}

            {/* 5. DEPT ADMIN (and Academic) */}
            {(role === 'superadmin' || role === 'admin_dept' || role === 'admin_academic' || role === 'admin') && (
                <>
                    <Route path="/admin/teachers" element={<TeacherManagement />} />
                    <Route path="/admin/courses" element={<Courses />} />
                    <Route path="/admin/notices" element={<Notices />} />
                </>
            )}

             {/* SHARED STUDENT VIEW (BUT CONTENT FILTERED BY ROLE) */}
             {isAdmin && (
                <Route path="/admin/students" element={<StudentManagement />} />
             )}
             
             {/* SHARED DEPARTMENTS */}
             {isAdmin && (
                <Route path="/admin/departments" element={<DepartmentManagement />} />
             )}

            <Route path="/settings" element={<PlaceholderPage title="Settings" />} />
            
            {/* Catch all redirect to root if logged in, else login */}
            <Route path="*" element={<Navigate to={user ? "/" : "/login"} replace />} />
        </Route>
      </Routes>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
           <AppRoutes />
           <Toaster position="top-right" />
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}
