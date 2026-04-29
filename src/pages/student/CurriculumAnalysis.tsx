import { GraduationCap } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';

// Mock Data Structure
interface CourseRequirement {
  id: number;
  type: string;
  coursesCompleted: number;
  coursesRequired: number;
  creditsCompleted: number;
  creditsRequired: number;
}

interface TotalRequirement {
  label: string;
  required: string | number;
  youHave: string | number;
  isCreditRow?: boolean;
}

const courseRequirements: CourseRequirement[] = [
  { id: 1, type: 'Remedial/Non Credit', coursesCompleted: 0, coursesRequired: 0, creditsCompleted: 0, creditsRequired: 0 },
  { id: 2, type: 'General', coursesCompleted: 4, coursesRequired: 4, creditsCompleted: 12, creditsRequired: 12 },
  { id: 3, type: 'Core', coursesCompleted: 25, coursesRequired: 48, creditsCompleted: 59, creditsRequired: 112 },
  { id: 4, type: 'Elective', coursesCompleted: 1, coursesRequired: 8, creditsCompleted: 3, creditsRequired: 20 },
  { id: 5, type: 'Project/Internship', coursesCompleted: 0, coursesRequired: 1, creditsCompleted: 0, creditsRequired: 3 },
  { id: 6, type: 'Research Methodology', coursesCompleted: 0, coursesRequired: 1, creditsCompleted: 0, creditsRequired: 3 },
];

const totalRequirements: TotalRequirement[] = [
  { label: 'Years', required: 'Min: 4 years, Max: 6 years', youHave: 2 },
  { label: 'Courses', required: 62, youHave: 30 },
  { label: 'Credits', required: 150, youHave: 74, isCreditRow: true },
  { label: 'CGPA', required: 2.5, youHave: 3.11 },
];

export function CurriculumAnalysis() {
  
  const isRequirementMet = (req: CourseRequirement) => {
    // If required is 0, it's met (or if both are 0). 
    // If completed < required, it's not met.
    if (req.coursesRequired === 0 && req.creditsRequired === 0) return true;
    return req.coursesCompleted >= req.coursesRequired && req.creditsCompleted >= req.creditsRequired;
  };

  return (
    <div className="min-h-screen bg-[#F3F4F6] p-6 relative pb-20">
      {/* Page Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-0.5 rounded border border-gray-700">
             <GraduationCap className="h-5 w-5 text-gray-800" />
        </div>
        <h1 className="text-xl font-bold text-gray-800">Curriculum Analysis</h1>
      </div>

      <div className="space-y-6 max-w-5xl mx-auto">
        
        {/* Summary Section */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
          <div className="bg-[#800000] py-3 px-6 text-center">
            <h2 className="text-white font-medium text-lg">Summary</h2>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex justify-between md:justify-start md:gap-20 border-b md:border-b-0 border-gray-100 pb-2 md:pb-0">
                <span className="font-bold text-gray-800">Program</span>
                <span className="font-medium text-gray-900">BSc in CSE (Diploma Students)</span>
              </div>
              <div className="flex justify-between md:justify-start md:gap-20 border-b md:border-b-0 border-gray-100 pb-2 md:pb-0">
                <span className="font-bold text-gray-800">Batch</span>
                <span className="font-medium text-gray-900">18</span>
              </div>
            </div>
          </div>
        </div>

        {/* Course Requirements for Degree */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
          <div className="bg-[#800000] py-3 px-6 text-center">
            <h2 className="text-white font-medium text-lg">Course Requirements for Degree</h2>
          </div>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-50/50 border-b border-gray-100 hover:bg-gray-50/50">
                  <TableHead className="font-bold text-gray-800 w-16 text-center">#</TableHead>
                  <TableHead className="font-bold text-gray-800">Course Type</TableHead>
                  <TableHead className="font-bold text-gray-800 text-center">Course Completed / Required</TableHead>
                  <TableHead className="font-bold text-gray-800 text-center">Credits Completed / Required</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {courseRequirements.map((req) => {
                  const met = isRequirementMet(req);
                  return (
                    <TableRow key={req.id} className={`${!met ? 'bg-red-50 hover:bg-red-50/80' : 'bg-white hover:bg-gray-50'} border-b border-gray-100 last:border-0`}>
                      <TableCell className="text-center font-medium text-gray-700">{req.id}</TableCell>
                      <TableCell className="font-medium text-gray-700">{req.type}</TableCell>
                      <TableCell className="text-center text-gray-600 font-medium">
                        {req.coursesCompleted} / {req.coursesRequired}
                      </TableCell>
                      <TableCell className="text-center text-gray-600 font-medium">
                        {req.creditsCompleted} / {req.creditsRequired}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </div>

        {/* Total Requirements for Degree */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
          <div className="bg-[#800000] py-3 px-6 text-center">
            <h2 className="text-white font-medium text-lg">Total Requirements for Degree</h2>
          </div>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-50/50 border-b border-gray-100 hover:bg-gray-50/50">
                  <TableHead className="font-bold text-gray-800 w-1/3"></TableHead>
                  <TableHead className="font-bold text-gray-800">Required</TableHead>
                  <TableHead className="font-bold text-gray-800">You Have</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {totalRequirements.map((req, idx) => (
                  <TableRow 
                    key={idx} 
                    className={`${req.isCreditRow ? 'bg-red-50 hover:bg-red-50/80' : 'bg-white hover:bg-gray-50'} border-b border-gray-100`}
                  >
                    <TableCell className="font-bold text-gray-800 pl-6">{req.label}</TableCell>
                    <TableCell className="font-medium text-gray-900">{req.required}</TableCell>
                    <TableCell className="font-medium text-gray-900">{req.youHave}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <div className="p-4 text-center bg-red-50 border-t border-red-100">
            <p className="text-red-500 font-medium text-sm">
              You are not eligible to get Your certificate yet.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
