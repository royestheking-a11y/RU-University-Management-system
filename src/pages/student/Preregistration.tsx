import { useState } from 'react';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '../../components/ui/table';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '../../components/ui/select';
import { ClipboardList, TriangleAlert, Settings } from 'lucide-react';
import { Button } from '../../components/ui/button';

// Mock data to match the screenshot
const preregisteredSections = [
  { code: 'MAT261.2', title: 'Linear Algebra and Matrices', credits: 3, faculty: 'N/A', time: '—' },
  { code: 'CSE384.2', title: 'Database Design Lab', credits: 1, faculty: 'N/A', time: '—' },
  { code: 'CSE383.2', title: 'Database Design', credits: 3, faculty: 'N/A', time: '—' },
  { code: 'CSE355.2', title: 'Image Processing', credits: 3, faculty: 'N/A', time: '—' },
  { code: 'CSE359.2', title: 'Graph Theory', credits: 3, faculty: 'N/A', time: '—' },
];

export function Preregistration() {
  const [semester, setSemester] = useState('Fall 2025');

  return (
    <div className="min-h-screen bg-gray-50/50 p-6 relative">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <ClipboardList className="h-6 w-6 text-gray-700" />
        <h1 className="text-xl font-bold text-gray-800">Preregistration</h1>
      </div>

      {/* Warning Alert */}
      <div className="bg-white border-l-4 border-orange-400 p-4 rounded-r-md shadow-sm mb-8 flex items-center gap-3">
        <TriangleAlert className="h-5 w-5 text-orange-500 shrink-0 fill-orange-100" />
        <span className="text-sm font-bold text-orange-500">
          Info: Your preregistration start time is not yet declared. For more information contact your coordinator.
        </span>
      </div>

      {/* Semester Selector */}
      <div className="flex justify-center mb-8">
        <div className="w-full max-w-xl bg-white p-2 rounded-lg shadow-sm border border-gray-100">
          <Select value={semester} onValueChange={setSemester}>
            <SelectTrigger className="w-full border-0 shadow-none focus:ring-0 text-center font-medium text-gray-700 h-10">
              <SelectValue placeholder="Select Semester" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Fall 2025">Fall 2025</SelectItem>
              <SelectItem value="Summer 2025">Summer 2025</SelectItem>
              <SelectItem value="Spring 2025">Spring 2025</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Main Table Section */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
        {/* Maroon Header */}
        <div className="bg-[#800000] py-3 px-6 text-center">
          <h2 className="text-white font-medium">Preregistered Sections</h2>
        </div>

        {/* Table Content */}
        <div className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent border-b border-gray-100">
                <TableHead className="py-4 pl-6 font-semibold text-gray-600">Code</TableHead>
                <TableHead className="py-4 font-semibold text-gray-600">Title</TableHead>
                <TableHead className="py-4 text-center font-semibold text-gray-600">Credits</TableHead>
                <TableHead className="py-4 text-center font-semibold text-gray-600">Faculty</TableHead>
                <TableHead className="py-4 text-right pr-6 font-semibold text-gray-600">Day # Time # Room</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {preregisteredSections.map((section, index) => (
                <TableRow key={index} className="hover:bg-gray-50/50 border-b border-gray-50 last:border-0">
                  <TableCell className="py-4 pl-6 font-medium text-gray-700">{section.code}</TableCell>
                  <TableCell className="py-4 text-gray-600">{section.title}</TableCell>
                  <TableCell className="py-4 text-center text-gray-600">{section.credits}</TableCell>
                  <TableCell className="py-4 text-center text-gray-600">{section.faculty}</TableCell>
                  <TableCell className="py-4 text-right pr-6 text-gray-400 font-medium">{section.time}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Floating Settings Button (Visual only as per screenshot) */}
    </div>
  );
}
