// Simple ID generator
const uuidv4 = () => Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);

// Types
export type UserRole = 'student' | 'instructor' | 'admin' | 'superadmin' | 'admin_academic' | 'admin_finance' | 'admin_registrar' | 'admin_dept';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
  // Student specific
  studentId?: string;
  program?: string;
  batch?: string;
  cgpa?: number;
  creditsCompleted?: number;
  creditsAttempted?: number;
  advisorName?: string;
  balance?: number;
}

export interface Course {
  id: string;
  code: string;
  title: string;
  credits: number;
  prerequisites: string[]; // Course IDs
  type: 'Core' | 'Elective' | 'General' | 'Capstone';
  category?: 'Major' | 'Minor' | 'GED';
}

export interface CurriculumRequirement {
  category: 'Major' | 'Minor' | 'GED' | 'Elective' | 'Capstone';
  requiredCredits: number;
  completedCredits: number;
}

export interface GradeSheet {
  semester: string;
  gpa: number;
  cgpa: number;
  status: 'Published' | 'Withheld';
  courses: StudentCourse[];
}

export interface ApplicationSchema {
  id: string;
  title: string;
  description: string;
  requiredDocuments: string[];
}

export interface Section {
  id: string;
  courseId: string;
  sectionName: string;
  instructorName: string;
  schedule: string;
  room: string;
  seatsTotal: number;
  seatsOccupied: number;
}

export interface StudentCourse {
  id: string;
  studentId: string;
  sectionId: string;
  courseId: string;
  status: 'Completed' | 'Approved' | 'Pre-registered' | 'In Progress' | 'Dropped';
  semester: string;
  grade?: string;
  gradePoint?: number;
}

export interface Transaction {
  id: string;
  studentId: string;
  date: string;
  description: string;
  amount: number;
  type: 'Credit' | 'Debit';
  balanceAfter: number;
}

// Initial Data Seeding
const INITIAL_USERS: User[] = [
  {
    id: 'user-1',
    name: 'Rizwan Ahmed',
    email: 'student@rizqara.edu.bd',
    role: 'student',
    studentId: '20230001',
    program: 'B.Sc. in CSE',
    batch: '231',
    cgpa: 3.75,
    creditsCompleted: 45,
    creditsAttempted: 45,
    advisorName: 'Dr. Sarah Karim',
    balance: 15000,
    avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'user-2',
    name: 'Dr. Sarah Karim',
    email: 'instructor@rizqara.edu.bd',
    role: 'instructor',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'user-3',
    name: 'Admin User',
    email: 'admin@rizqara.edu.bd',
    role: 'superadmin',
    avatarUrl: 'https://github.com/shadcn.png',
  },
  {
    id: 'user-4',
    name: 'Academic Admin',
    email: 'academic@rizqara.edu.bd',
    role: 'admin_academic',
    avatarUrl: 'https://ui-avatars.com/api/?name=Academic+Admin&background=random',
  },
  {
    id: 'user-5',
    name: 'Finance Admin',
    email: 'finance@rizqara.edu.bd',
    role: 'admin_finance',
    avatarUrl: 'https://ui-avatars.com/api/?name=Finance+Admin&background=random',
  },
  {
    id: 'user-6',
    name: 'Registrar Admin',
    email: 'registrar@rizqara.edu.bd',
    role: 'admin_registrar',
    avatarUrl: 'https://ui-avatars.com/api/?name=Registrar+Admin&background=random',
  },
  {
    id: 'user-7',
    name: 'Dept Admin',
    email: 'dept@rizqara.edu.bd',
    role: 'admin_dept',
    avatarUrl: 'https://ui-avatars.com/api/?name=Dept+Admin&background=random',
  }
];

const INITIAL_COURSES: Course[] = [
  { id: 'c-1', code: 'CSE101', title: 'Introduction to Computer Science', credits: 3, prerequisites: [], type: 'Core', category: 'Major' },
  { id: 'c-2', code: 'CSE102', title: 'Structured Programming', credits: 3, prerequisites: ['c-1'], type: 'Core', category: 'Major' },
  { id: 'c-3', code: 'ENG101', title: 'English Foundation', credits: 3, prerequisites: [], type: 'General', category: 'GED' },
  { id: 'c-4', code: 'MAT101', title: 'Differential Calculus', credits: 3, prerequisites: [], type: 'General', category: 'GED' },
  { id: 'c-5', code: 'CSE201', title: 'Data Structures', credits: 3, prerequisites: ['c-2'], type: 'Core', category: 'Major' },
  { id: 'c-6', code: 'CSE202', title: 'Algorithms', credits: 3, prerequisites: ['c-5'], type: 'Core', category: 'Major' },
  { id: 'c-7', code: 'EEE101', title: 'Electrical Circuits', credits: 3, prerequisites: [], type: 'Core', category: 'Minor' },
  { id: 'c-8', code: 'PHY101', title: 'Physics I', credits: 3, prerequisites: [], type: 'General', category: 'GED' },
];

const INITIAL_SECTIONS: Section[] = [
  { id: 's-1', courseId: 'c-5', sectionName: 'A', instructorName: 'Dr. Sarah Karim', schedule: 'Sun-Tue 10:00-11:30', room: 'LB-301', seatsTotal: 40, seatsOccupied: 35 },
  { id: 's-2', courseId: 'c-6', sectionName: 'B', instructorName: 'Prof. Rahman', schedule: 'Mon-Wed 14:00-15:30', room: 'LB-302', seatsTotal: 40, seatsOccupied: 12 },
  { id: 's-3', courseId: 'c-1', sectionName: 'A', instructorName: 'Dr. Sarah Karim', schedule: 'Sun-Tue 08:30-10:00', room: 'LB-301', seatsTotal: 45, seatsOccupied: 40 },
];

// Student Courses Initial Data
// Extended history for grades
const INITIAL_STUDENT_COURSES: StudentCourse[] = [
  { id: 'sc-1', studentId: 'user-1', sectionId: 's-x', courseId: 'c-1', status: 'Completed', grade: 'A', gradePoint: 4.0, semester: 'Spring 2023' },
  { id: 'sc-2', studentId: 'user-1', sectionId: 's-x', courseId: 'c-3', status: 'Completed', grade: 'B+', gradePoint: 3.25, semester: 'Spring 2023' },
  { id: 'sc-3', studentId: 'user-1', sectionId: 's-x', courseId: 'c-4', status: 'Completed', grade: 'A-', gradePoint: 3.75, semester: 'Spring 2023' },
  { id: 'sc-4', studentId: 'user-1', sectionId: 's-x', courseId: 'c-2', status: 'Completed', grade: 'A', gradePoint: 4.0, semester: 'Summer 2023' },
  { id: 'sc-5', studentId: 'user-1', sectionId: 's-x', courseId: 'c-7', status: 'Completed', grade: 'B', gradePoint: 3.0, semester: 'Summer 2023' },
  { id: 'sc-6', studentId: 'user-1', sectionId: 's-1', courseId: 'c-5', status: 'Approved', semester: 'Fall 2023' }, // Current
  { id: 'sc-7', studentId: 'user-1', sectionId: 's-2', courseId: 'c-6', status: 'Approved', semester: 'Fall 2023' }, // Current
];

const INITIAL_TRANSACTIONS: Transaction[] = [
  { id: 't-1', studentId: 'user-1', date: '2023-01-10', description: 'Admission Fee', amount: 25000, type: 'Debit', balanceAfter: 25000 },
  { id: 't-2', studentId: 'user-1', date: '2023-01-15', description: 'Payment (Bkash)', amount: 25000, type: 'Credit', balanceAfter: 0 },
  { id: 't-3', studentId: 'user-1', date: '2023-09-01', description: 'Fall 2023 Tuition', amount: 30000, type: 'Debit', balanceAfter: 30000 },
  { id: 't-4', studentId: 'user-1', date: '2023-09-10', description: 'Payment (Bank)', amount: 15000, type: 'Credit', balanceAfter: 15000 },
];

const APPLICATION_TYPES: ApplicationSchema[] = [
  { id: 'app-1', title: 'Course Drop', description: 'Drop a course after the deadline.', requiredDocuments: ['Advisor Recommendation'] },
  { id: 'app-2', title: 'Tuition Fee Waiver', description: 'Apply for financial aid based on merit or need.', requiredDocuments: ['Income Statement', 'Mark Sheet'] },
  { id: 'app-3', title: 'Transcript Request', description: 'Official academic transcript.', requiredDocuments: ['Payment Receipt'] },
  { id: 'app-4', title: 'Readmission', description: 'Apply for readmission after a semester drop.', requiredDocuments: [] },
  { id: 'app-5', title: 'Migration Certificate', description: 'Request for university migration/transfer certificate.', requiredDocuments: ['Clearance Form', 'ID Card Surrender'] },
];

const INITIAL_APPLICATIONS: Application[] = [
    { id: 'a-1', studentId: 'user-1', type: 'Waiver', subject: 'Merit Scholarship Spring 23', status: 'Approved', dateSubmitted: '2023-02-01', stage: 'completed' },
    { id: 'a-2', studentId: 'user-1', type: 'Course Drop', subject: 'Drop CSE202 (Health Issue)', status: 'Pending', dateSubmitted: '2023-10-15', stage: 'academic_review' },
    { id: 'a-3', studentId: 'user-1', type: 'Transcript', subject: 'Official Transcript for Visa', status: 'Processing', dateSubmitted: '2023-10-20', stage: 'finance_clearance' },
    { id: 'a-4', studentId: 'user-1', type: 'Certificate', subject: 'Provisional Certificate', status: 'Pending', dateSubmitted: '2023-10-21', stage: 'registrar_review' },
    { id: 'a-5', studentId: 'user-1', type: 'Certificate', subject: 'Original Convocation Cert', status: 'Pending', dateSubmitted: '2024-01-05', stage: 'finance_clearance' },
    { id: 'a-6', studentId: 'user-1', type: 'Readmission', subject: 'Readmission Fall 2024', status: 'Pending', dateSubmitted: '2024-01-02', stage: 'academic_review' },
    { id: 'a-7', studentId: 'user-1', type: 'Migration', subject: 'Transfer to North South University', status: 'Pending', dateSubmitted: '2024-01-10', stage: 'registrar_review' }
];

export interface Application {
    id: string;
    studentId: string;
    type: string;
    subject: string;
    status: 'Pending' | 'Approved' | 'Rejected' | 'Processing';
    dateSubmitted: string;
    stage?: 'academic_review' | 'finance_clearance' | 'registrar_review' | 'completed';
}

// Service Class
class DataService {
  // ... existing code ...
  private get<T>(key: string, initial: T): T {
    try {
      const stored = localStorage.getItem(key);
      if (stored) return JSON.parse(stored);
      localStorage.setItem(key, JSON.stringify(initial));
      return initial;
    } catch (e) {
      console.error('LocalStorage error:', e);
      return initial;
    }
  }

  private set<T>(key: string, data: T): void {
    localStorage.setItem(key, JSON.stringify(data));
  }

  // Users & Auth
  getUsers(): User[] { return this.get('users', INITIAL_USERS); }
  
  // Simple session management for demo
  getCurrentUser(): User | null { 
      const stored = localStorage.getItem('current_user_id');
      const users = this.getUsers();
      if (stored) {
          const found = users.find(u => u.id === stored);
          if (found) return found;

          // Fallback: Check initial users in case localStorage is stale
          const initialFound = INITIAL_USERS.find(u => u.id === stored);
          if (initialFound) return initialFound;
      }
      return null; 
  }

  setCurrentUser(userId: string) {
      localStorage.setItem('current_user_id', userId);
      // window.location.reload(); // Removed to prevent black screen. State is handled by AuthContext.
  }

  // Courses
  getCourses(): Course[] { return this.get('courses', INITIAL_COURSES); }
  getSections(): Section[] { return this.get('sections', INITIAL_SECTIONS); }
  
  // Student Data
  getStudentCourses(studentId: string): StudentCourse[] {
    const all = this.get<StudentCourse[]>('student_courses', INITIAL_STUDENT_COURSES);
    return all.filter(sc => sc.studentId === studentId);
  }

  getStudentTransactions(studentId: string): Transaction[] {
    const all = this.get<Transaction[]>('transactions', INITIAL_TRANSACTIONS);
    return all.filter(t => t.studentId === studentId);
  }

  getCurriculumRequirements(): CurriculumRequirement[] {
      return [
          { category: 'Major', requiredCredits: 60, completedCredits: 24 },
          { category: 'GED', requiredCredits: 30, completedCredits: 12 },
          { category: 'Minor', requiredCredits: 15, completedCredits: 3 },
          { category: 'Elective', requiredCredits: 12, completedCredits: 6 },
          { category: 'Capstone', requiredCredits: 6, completedCredits: 0 },
      ];
  }

  // Applications
  getApplicationTypes(): ApplicationSchema[] { return APPLICATION_TYPES; }
  
  getStudentApplications(studentId: string): Application[] {
      const all = this.get<Application[]>('applications', INITIAL_APPLICATIONS);
      return all.filter(a => a.studentId === studentId);
  }

  submitApplication(studentId: string, type: any, subject: string) {
      const all = this.get<Application[]>('applications', INITIAL_APPLICATIONS);
      const newApp: Application = {
          id: uuidv4(),
          studentId,
          type,
          subject,
          status: 'Pending',
          dateSubmitted: new Date().toISOString().split('T')[0]
      };
      this.set('applications', [...all, newApp]);
  }

  // Finance
  makePayment(studentId: string, amount: number) {
      const all = this.get<Transaction[]>('transactions', INITIAL_TRANSACTIONS);
      const newTrans: Transaction = {
          id: uuidv4(),
          studentId,
          date: new Date().toISOString().split('T')[0],
          description: 'Online Payment',
          amount,
          type: 'Credit',
          balanceAfter: 0 // In real app would calc
      };
      
      // Update balance logic (simplified)
      const lastBal = all.filter(t => t.studentId === studentId).pop()?.balanceAfter || 0;
      newTrans.balanceAfter = lastBal - amount;
      
      this.set('transactions', [...all, newTrans]);

      // Update user balance
      const users = this.getUsers();
      const user = users.find(u => u.id === studentId);
      if (user) {
          user.balance = newTrans.balanceAfter;
          this.set('users', users);
      }
  }

  // Instructor
  getInstructorSections(instructorName: string): Section[] {
      return this.getSections().filter(s => s.instructorName === instructorName);
  }
  
  getStudentsInSection(sectionId: string): User[] {
     // 1. Get all student course records for this section
     const allStudentCourses = this.get<StudentCourse[]>('student_courses', INITIAL_STUDENT_COURSES);
     const enrolledStudentIds = allStudentCourses
        .filter(sc => sc.sectionId === sectionId)
        .map(sc => sc.studentId);
     
     // 2. Fetch user details for these IDs
     const allUsers = this.getUsers();
     return allUsers.filter(u => enrolledStudentIds.includes(u.id));
  }

  // Actions
  registerCourse(studentId: string, sectionId: string, courseId: string) {
    const all = this.get<StudentCourse[]>('student_courses', INITIAL_STUDENT_COURSES);
    const newRegistration: StudentCourse = {
      id: uuidv4(),
      studentId,
      sectionId,
      courseId,
      status: 'Pre-registered',
      semester: 'Fall 2023' // Mock current semester
    };
    this.set('student_courses', [...all, newRegistration]);
    return newRegistration;
  }
}

export const db = new DataService();
