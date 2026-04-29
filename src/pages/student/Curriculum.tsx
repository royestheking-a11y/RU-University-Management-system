import { Book, ChevronDown, ChevronRight, Search } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from '../../components/ui/accordion';
import { Badge } from '../../components/ui/badge';

// Mock Data for Curriculum
const curriculumData = [
  {
    semester: 'Level 1 Term 1',
    credits: 13.5,
    courses: [
      { code: 'CSE111', title: 'Computer Fundamentals', credits: 3.0, type: 'Core', prereq: '-' },
      { code: 'ENG101', title: 'Foundation English', credits: 3.0, type: 'General', prereq: '-' },
      { code: 'MAT101', title: 'Differential and Integral Calculus', credits: 3.0, type: 'Math', prereq: '-' },
      { code: 'PHY101', title: 'Physics I', credits: 3.0, type: 'Science', prereq: '-' },
      { code: 'PHY102', title: 'Physics I Lab', credits: 1.5, type: 'Science', prereq: '-' },
    ]
  },
  {
    semester: 'Level 1 Term 2',
    credits: 14.0,
    courses: [
      { code: 'CSE121', title: 'Structured Programming Language', credits: 3.0, type: 'Core', prereq: 'CSE111' },
      { code: 'CSE122', title: 'Structured Programming Language Lab', credits: 1.5, type: 'Core', prereq: '-' },
      { code: 'MAT102', title: 'Coordinate Geometry and Linear Algebra', credits: 3.0, type: 'Math', prereq: 'MAT101' },
      { code: 'ENG102', title: 'English Composition and Reading', credits: 3.0, type: 'General', prereq: 'ENG101' },
      { code: 'CHM101', title: 'Chemistry', credits: 3.0, type: 'Science', prereq: '-' },
      { code: 'CHM102', title: 'Chemistry Lab', credits: 0.5, type: 'Science', prereq: '-' },
    ]
  },
  {
    semester: 'Level 2 Term 1',
    credits: 15.0,
    courses: [
      { code: 'CSE211', title: 'Object Oriented Programming', credits: 3.0, type: 'Core', prereq: 'CSE121' },
      { code: 'CSE212', title: 'Object Oriented Programming Lab', credits: 1.5, type: 'Core', prereq: '-' },
      { code: 'CSE213', title: 'Digital Logic Design', credits: 3.0, type: 'Core', prereq: '-' },
      { code: 'CSE214', title: 'Digital Logic Design Lab', credits: 1.5, type: 'Core', prereq: '-' },
      { code: 'MAT201', title: 'Ordinary and Partial Differential Equations', credits: 3.0, type: 'Math', prereq: 'MAT102' },
      { code: 'STA201', title: 'Statistics for Engineers', credits: 3.0, type: 'Math', prereq: '-' },
    ]
  },
  {
    semester: 'Level 2 Term 2',
    credits: 13.5,
    courses: [
      { code: 'CSE221', title: 'Data Structures', credits: 3.0, type: 'Core', prereq: 'CSE211' },
      { code: 'CSE222', title: 'Data Structures Lab', credits: 1.5, type: 'Core', prereq: '-' },
      { code: 'CSE223', title: 'Computer Architecture and Organization', credits: 3.0, type: 'Core', prereq: 'CSE213' },
      { code: 'MAT202', title: 'Complex Variable and Fourier Analysis', credits: 3.0, type: 'Math', prereq: 'MAT201' },
      { code: 'ECO201', title: 'Principles of Economics', credits: 3.0, type: 'General', prereq: '-' },
    ]
  }
];

export function Curriculum() {
  return (
    <div className="min-h-screen bg-[#F3F4F6] p-6 relative pb-20">
      {/* Page Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-0.5 rounded border border-gray-700">
             <Book className="h-5 w-5 text-gray-800" />
        </div>
        <h1 className="text-xl font-bold text-gray-800">Curriculum Details</h1>
      </div>

      <div className="space-y-6 max-w-5xl mx-auto">
        
        {/* Search / Filter Section */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input 
              placeholder="Search curriculum..." 
              className="pl-10 border-gray-200 bg-gray-50/50"
            />
          </div>
          <Button variant="outline" className="text-gray-600 border-gray-200">
            Download PDF
          </Button>
        </div>

        {/* Curriculum List */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
          <div className="bg-[#800000] py-3 px-6 text-center">
            <h2 className="text-white font-medium text-lg">BSc in Computer Science & Engineering</h2>
          </div>
          
          <div className="p-6">
            <Accordion type="multiple" defaultValue={['item-0']} className="space-y-4">
              {curriculumData.map((sem, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border border-gray-200 rounded-lg px-4 shadow-sm bg-gray-50/30">
                  <AccordionTrigger className="hover:no-underline py-4">
                    <div className="flex items-center gap-4 w-full">
                      <span className="font-bold text-gray-800 text-lg">{sem.semester}</span>
                      <Badge variant="secondary" className="bg-[#800000]/10 text-[#800000] hover:bg-[#800000]/20">
                        {sem.credits} Credits
                      </Badge>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pb-4">
                    <div className="border rounded-md overflow-hidden bg-white">
                      <table className="w-full text-sm text-left">
                        <thead className="bg-gray-100 text-gray-700 font-semibold uppercase text-xs">
                          <tr>
                            <th className="px-4 py-3 border-b">Code</th>
                            <th className="px-4 py-3 border-b w-1/2">Course Title</th>
                            <th className="px-4 py-3 border-b text-center">Credits</th>
                            <th className="px-4 py-3 border-b text-center">Type</th>
                            <th className="px-4 py-3 border-b text-right">Prerequisite</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {sem.courses.map((course, idx) => (
                            <tr key={idx} className="hover:bg-gray-50">
                              <td className="px-4 py-3 font-medium text-gray-900">{course.code}</td>
                              <td className="px-4 py-3 text-gray-600">{course.title}</td>
                              <td className="px-4 py-3 text-center text-gray-600">{course.credits}</td>
                              <td className="px-4 py-3 text-center">
                                <Badge variant="outline" className="text-xs font-normal text-gray-500 border-gray-300">
                                  {course.type}
                                </Badge>
                              </td>
                              <td className="px-4 py-3 text-right text-gray-500 italic">{course.prereq}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </div>
  );
}
