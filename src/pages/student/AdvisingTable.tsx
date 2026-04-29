import { useState } from 'react';
import { List, TriangleAlert, Settings, Search, ChevronDown, X } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';

// Mock Data for Top Tables
const advisedSections = [
  { id: 1, code: 'CSE343.16', credits: 3, faculty: 'N/A', type: 'Regular' },
  { id: 2, code: 'CSE365.7', credits: 3, faculty: 'N/A', type: 'Regular' },
  { id: 3, code: 'CSE471.3', credits: 3, faculty: 'N/A', type: 'Regular' },
  { id: 4, code: 'CSE472.3', credits: 1, faculty: 'N/A', type: 'Regular' },
  { id: 5, code: 'MAT241.13', credits: 3, faculty: 'N/A', type: 'Regular' },
];

const registeredSections = [
  { id: 1, code: 'CSE343.16', credits: 3, title: 'Computer Architecture', type: 'Regular' },
  { id: 2, code: 'CSE365.7', credits: 3, title: 'Artificial Intelligence', type: 'Regular' },
  { id: 3, code: 'CSE471.3', credits: 3, title: 'Web and Internet Programming', type: 'Regular' },
  { id: 4, code: 'CSE472.3', credits: 1, title: 'Web and Internet Programming Lab', type: 'Regular' },
  { id: 5, code: 'MAT241.13', credits: 3, title: 'Complex Variables and Transforms (Laplace & Fourier)', type: 'Regular' },
];

// Mock Data for Offered Sections
const offeredSections = [
  {
    code: 'ACT141.3',
    title: 'Introduction to Accounting',
    credits: 3,
    faculty: '[MAC] Mohammad Ahsan Chowdhury',
    advised: 0,
    limit: 1,
    schedule: 'SUN # 08:30 ~ 09:50 @ SEU326\nTUE # 08:30 ~ 09:50 @ SEU326',
    type: 'RETAKE A-',
    note: ''
  },
  {
    code: 'ACT141.11',
    title: 'Introduction to Accounting',
    credits: 3,
    faculty: '[ISH] Ishter Mahal',
    advised: 40,
    limit: 41,
    schedule: 'FRI # 10:00 ~ 12:00 @ SEU509',
    type: 'RETAKE A-',
    note: ''
  },
  {
    code: 'MGT281.15',
    title: 'Introduction to Business & Management',
    credits: 3,
    faculty: '[ASNA] Abu Sayeed Nooruddin Ahmed',
    advised: 21,
    limit: 40,
    schedule: 'SAT # 13:30 ~ 15:30 @ SEU804',
    type: 'RETAKE B+',
    note: ''
  },
  {
    code: 'PHY161.15',
    title: 'Physics I',
    credits: 3,
    faculty: '[IJ] Ishrat Jahan',
    advised: 29,
    limit: 30,
    schedule: 'FRI # 12:00 ~ 15:00 @ SEU510',
    type: 'RETAKE B-',
    note: ''
  },
  {
    code: 'PHY181.8',
    title: 'Physics II',
    credits: 3,
    faculty: '[IJ] Ishrat Jahan',
    advised: 33,
    limit: 35,
    schedule: 'FRI # 10:00 ~ 12:00 @ SEU324',
    type: 'RETAKE B-',
    note: ''
  },
  {
    code: 'PHY181.9',
    title: 'Physics II',
    credits: 3,
    faculty: '[DAM] Dr. Abdulla Al Momin',
    advised: 33,
    limit: 33,
    schedule: 'SAT # 11:30 ~ 13:30 @ SEU323',
    type: 'RETAKE B-',
    note: ''
  },
  {
    code: 'PHY182.12',
    title: 'Physics II Lab',
    credits: 1,
    faculty: '[KDS] Kanta Das',
    advised: 27,
    limit: 27,
    schedule: 'FRI # 15:00 ~ 16:00 @ SEU322',
    type: 'RETAKE A-',
    note: ''
  },
  {
    code: 'SOC341.12',
    title: 'Engineering Ethics',
    credits: 3,
    faculty: '[MEK] Mohammad Enamul Kabir',
    advised: 37,
    limit: 37,
    schedule: 'FRI # 08:00 ~ 10:00 @ SEU516',
    type: 'RETAKE B',
    note: ''
  },
  {
    code: 'STA281.11',
    title: 'Statistical Methods & Probability',
    credits: 3,
    faculty: '[DAAH] Dr. Ali Ahmed Howlader',
    advised: 37,
    limit: 37,
    schedule: 'SAT # 11:30 ~ 13:30 @ SEU510',
    type: 'REGULAR',
    note: ''
  }
];

export function AdvisingTable() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="min-h-screen bg-[#F3F4F6] p-6 relative pb-20">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-0.5 rounded border border-gray-700">
            <List className="h-5 w-5 text-gray-800" />
        </div>
        <h1 className="text-xl font-bold text-gray-800">Advising Table</h1>
      </div>

      {/* Info Alert */}
      <div className="bg-white border-l-[3px] border-orange-400 p-4 rounded shadow-sm flex items-center gap-3 mb-8">
        <TriangleAlert className="h-5 w-5 text-orange-400 shrink-0 fill-orange-100" />
        <span className="text-sm font-bold text-orange-400">
          Info: Your advising start time is not yet declared. For more information contact your coordinator.
        </span>
      </div>

      {/* Top Section: Two Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        
        {/* Advised Sections */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100 flex flex-col h-full">
            <div className="bg-[#800000] py-3 px-6 text-center">
                <h2 className="text-white font-medium">Advised Sections</h2>
            </div>
            <Table>
                <TableHeader>
                    <TableRow className="hover:bg-transparent border-b border-gray-100">
                        <TableHead className="w-[50px] text-center font-semibold text-gray-600">#</TableHead>
                        <TableHead className="font-semibold text-gray-600">Code</TableHead>
                        <TableHead className="text-center font-semibold text-gray-600">Credits</TableHead>
                        <TableHead className="text-center font-semibold text-gray-600">Faculty</TableHead>
                        <TableHead className="text-right pr-6 font-semibold text-gray-600">Advising Type</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {advisedSections.map((row) => (
                        <TableRow key={row.id} className="hover:bg-gray-50/50 border-b border-gray-50">
                            <TableCell className="text-center font-medium text-gray-500">{row.id}</TableCell>
                            <TableCell className="font-medium text-gray-700">{row.code}</TableCell>
                            <TableCell className="text-center text-gray-600">{row.credits}</TableCell>
                            <TableCell className="text-center text-gray-600">{row.faculty}</TableCell>
                            <TableCell className="text-right pr-6 text-gray-600">{row.type}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>

        {/* Registered Sections */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100 flex flex-col h-full">
            <div className="bg-[#800000] py-3 px-6 text-center">
                <h2 className="text-white font-medium">Registered Sections</h2>
            </div>
            <Table>
                <TableHeader>
                    <TableRow className="hover:bg-transparent border-b border-gray-100">
                        <TableHead className="w-[50px] text-center font-semibold text-gray-600">#</TableHead>
                        <TableHead className="font-semibold text-gray-600">Code</TableHead>
                        <TableHead className="text-center font-semibold text-gray-600">Credits</TableHead>
                        <TableHead className="font-semibold text-gray-600">Title</TableHead>
                        <TableHead className="text-right pr-6 font-semibold text-gray-600">Advising Type</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {registeredSections.map((row) => (
                        <TableRow key={row.id} className="hover:bg-gray-50/50 border-b border-gray-50">
                            <TableCell className="text-center font-medium text-gray-500">{row.id}</TableCell>
                            <TableCell className="font-medium text-gray-700">{row.code}</TableCell>
                            <TableCell className="text-center text-gray-600">{row.credits}</TableCell>
                            <TableCell className="text-gray-600 text-xs md:text-sm leading-tight max-w-[200px]">{row.title}</TableCell>
                            <TableCell className="text-right pr-6 text-gray-600">{row.type}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
      </div>

      {/* Filter Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
        <div className="flex flex-col md:flex-row gap-6 items-end">
            <div className="flex-1 space-y-2 w-full">
                <label className="text-sm font-semibold text-gray-700">What are you looking for in Offered Sections?</label>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input 
                        placeholder="Search by course code or title" 
                        className="pl-10 border-gray-200"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>
            
            <div className="w-full md:w-48 space-y-2">
                <label className="text-sm font-semibold text-gray-700">Credits</label>
                <Select defaultValue="all">
                    <SelectTrigger className="border-gray-200">
                        <SelectValue placeholder="All" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All</SelectItem>
                        <SelectItem value="1">1</SelectItem>
                        <SelectItem value="3">3</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            <div className="w-full md:w-48 space-y-2">
                <label className="text-sm font-semibold text-gray-700">View Sections By</label>
                <Select defaultValue="all">
                    <SelectTrigger className="border-gray-200">
                        <SelectValue placeholder="All" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All</SelectItem>
                        <SelectItem value="regular">Regular</SelectItem>
                        <SelectItem value="retake">Retake</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            <div className="flex gap-2">
                <Button size="icon" className="bg-[#800000] hover:bg-[#600000]">
                    <ChevronDown className="h-4 w-4" />
                </Button>
                <Button className="bg-[#800000] hover:bg-[#600000] gap-2 px-6">
                    <X className="h-4 w-4" />
                    Clear
                </Button>
            </div>
        </div>
      </div>

      {/* Offered Sections Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
        <div className="bg-[#800000] py-3 px-6 text-center">
            <h2 className="text-white font-medium">Offered Sections</h2>
        </div>
        <div className="overflow-x-auto">
            <Table>
                <TableHeader>
                    <TableRow className="hover:bg-transparent border-b border-gray-100 bg-gray-50/50">
                        <TableHead className="font-semibold text-gray-600 pl-6">Code</TableHead>
                        <TableHead className="font-semibold text-gray-600 min-w-[200px]">Title</TableHead>
                        <TableHead className="text-center font-semibold text-gray-600">Credits</TableHead>
                        <TableHead className="font-semibold text-gray-600 min-w-[250px]">Faculty</TableHead>
                        <TableHead className="text-center font-semibold text-gray-600">Advised</TableHead>
                        <TableHead className="text-center font-semibold text-gray-600">Limit</TableHead>
                        <TableHead className="font-semibold text-gray-600 min-w-[250px]">Day # Time # Room</TableHead>
                        <TableHead className="text-center font-semibold text-gray-600 whitespace-nowrap">Advising Type</TableHead>
                        <TableHead className="text-center font-semibold text-gray-600">Note</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {offeredSections.map((section, idx) => (
                        <TableRow key={idx} className="hover:bg-gray-50/50 border-b border-gray-50 last:border-0 group">
                            <TableCell className="font-medium text-gray-700 pl-6 align-top py-4">{section.code}</TableCell>
                            <TableCell className="text-gray-600 align-top py-4 text-sm font-medium">{section.title}</TableCell>
                            <TableCell className="text-center text-gray-600 align-top py-4">{section.credits}</TableCell>
                            <TableCell className="text-gray-600 align-top py-4 text-sm">{section.faculty}</TableCell>
                            <TableCell className="text-center text-gray-600 align-top py-4">{section.advised}</TableCell>
                            <TableCell className="text-center text-gray-600 align-top py-4">{section.limit}</TableCell>
                            <TableCell className="text-gray-600 align-top py-4 text-xs font-medium uppercase leading-relaxed">
                                {section.schedule.split('\n').map((line, i) => (
                                    <div key={i}>{line}</div>
                                ))}
                            </TableCell>
                            <TableCell className="text-center text-gray-600 align-top py-4 text-xs font-semibold whitespace-pre-line">{section.type.replace(' ', '\n')}</TableCell>
                            <TableCell className="text-center text-gray-600 align-top py-4">{section.note}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
      </div>

      {/* Floating Settings Button */}
    </div>
  );
}
