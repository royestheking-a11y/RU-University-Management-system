import React from 'react';
import { db } from '../../services/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Alert, AlertDescription } from '../../components/ui/alert';
import { Badge } from '../../components/ui/badge';
import { Info, Menu } from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ComposedChart
} from 'recharts';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../components/ui/table';

// Mock Data for Charts
const RESULT_SUMMARY_DATA = [
  { semester: 'Fall 2023', gpa: 3.75, cgpa: 3.75, credits: 12 },
  { semester: 'Spring 2024', gpa: 3.60, cgpa: 3.68, credits: 15 },
  { semester: 'Summer 2024', gpa: 3.80, cgpa: 3.71, credits: 12 },
  { semester: 'Fall 2024', gpa: 3.50, cgpa: 3.65, credits: 15 },
  { semester: 'Spring 2025', gpa: 3.90, cgpa: 3.70, credits: 15 },
  { semester: 'Summer 2025', gpa: 3.85, cgpa: 3.72, credits: 5 }, // Current
];

const GRADE_DISTRIBUTION_DATA = [
  { grade: 'A+', count: 3 },
  { grade: 'A', count: 3 },
  { grade: 'A-', count: 6 },
  { grade: 'B+', count: 5 },
  { grade: 'B', count: 3 },
  { grade: 'B-', count: 4 },
  { grade: 'C+', count: 4 },
  { grade: 'C', count: 2 },
  { grade: 'D', count: 0 },
  { grade: 'F', count: 0 },
  { grade: 'I', count: 0 },
  { grade: 'R', count: 0 },
];

export function Grades() {
  const user = db.getCurrentUser();

  return (
    <div className="space-y-6 w-full max-w-[100vw] overflow-hidden px-1">
      {/* Header */}
      <div className="flex items-center gap-2">
        <div className="p-2 bg-gray-100 rounded-md">
           <BarChart className="h-5 w-5 text-gray-600" />
        </div>
        <h1 className="text-xl font-bold text-gray-900">Grades</h1>
      </div>

      {/* Info Alert */}
      <Alert className="bg-blue-50 border-blue-100 text-blue-700 flex items-start gap-2">
        <Info className="h-5 w-5 text-blue-600 mt-0.5" />
        <AlertDescription className="text-xs md:text-sm leading-relaxed">
          Your semester wise grade shows your course wise grade and retake merged view course shows that which course you should retake to increase the CGPA. Grade analysis line chart show your GPA and CGPA statistics and Grade histogram shows per grade count.
        </AlertDescription>
      </Alert>

      {/* Grade Summary Table */}
      <div className="rounded-lg overflow-hidden border border-gray-100 shadow-sm bg-white">
        <div className="bg-[#800000] text-white p-3 font-semibold text-center text-sm md:text-base">
          Grade Summary
        </div>
        <div className="p-4 md:p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 md:gap-y-0">
             {/* Left Column */}
             <div className="space-y-3 md:pr-10">
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                   <span className="font-semibold text-gray-700 text-sm">Credits Completed</span>
                   <span className="font-bold text-gray-900 text-sm">74</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                   <span className="font-semibold text-gray-700 text-sm">Credits Attempted</span>
                   <span className="font-bold text-gray-900 text-sm">74</span>
                </div>
             </div>

             {/* Right Column */}
             <div className="space-y-3 md:pl-10 md:border-l border-gray-100">
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                   <span className="font-semibold text-gray-700 text-sm">CGPA (By Credits Completed)</span>
                   <span className="font-bold text-gray-900 text-sm">3.11</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                   <span className="font-semibold text-gray-700 text-sm">CGPA (By Credits Attempted)</span>
                   <span className="font-bold text-gray-900 text-sm">3.11</span>
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Result Summary Chart */}
        <Card className="border border-gray-100 shadow-sm">
           <CardHeader className="pb-2">
             <CardTitle className="text-[#800000] text-center text-base">Result Summary</CardTitle>
           </CardHeader>
           <CardContent>
             <div className="h-[300px] w-full">
               <ResponsiveContainer width="100%" height="100%">
                 <ComposedChart data={RESULT_SUMMARY_DATA} margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                    <XAxis 
                      dataKey="semester" 
                      tick={{fontSize: 10}} 
                      axisLine={false} 
                      tickLine={false}
                      interval={0}
                      angle={-10}
                      textAnchor="end"
                    />
                    <YAxis 
                      yAxisId="left" 
                      orientation="left" 
                      stroke="#888888" 
                      fontSize={10} 
                      axisLine={false} 
                      tickLine={false} 
                      domain={[0, 16]} 
                      label={{ value: 'Semester Wise Credit', angle: -90, position: 'insideLeft', fontSize: 10, fill: '#666' }}
                    />
                    <YAxis 
                      yAxisId="right" 
                      orientation="right" 
                      stroke="#888888" 
                      fontSize={10} 
                      axisLine={false} 
                      tickLine={false} 
                      domain={[0, 4]} 
                    />
                    <Tooltip />
                    <Legend verticalAlign="bottom" height={36} iconSize={8} wrapperStyle={{ fontSize: '10px' }} />
                    
                    <Bar yAxisId="left" dataKey="credits" fill="#bbf7d0" barSize={20} name="Credits" radius={[4, 4, 0, 0]} fillOpacity={0.6} />
                    <Line yAxisId="right" type="monotone" dataKey="gpa" stroke="#3b82f6" strokeWidth={2} dot={{r: 3}} name="GPA" />
                    <Line yAxisId="right" type="monotone" dataKey="cgpa" stroke="#f59e0b" strokeWidth={2} dot={{r: 3}} name="CGPA" />
                 </ComposedChart>
               </ResponsiveContainer>
             </div>
           </CardContent>
        </Card>

        {/* Grade Distribution Chart */}
        <Card className="border border-gray-100 shadow-sm">
           <CardHeader className="pb-2 flex flex-row items-center justify-between">
             <div className="w-full text-center">
               <CardTitle className="text-[#800000] text-base">Grade</CardTitle>
             </div>
             <Button variant="ghost" size="icon" className="absolute right-4 top-4 h-8 w-8">
               <Menu className="h-4 w-4" />
             </Button>
           </CardHeader>
           <CardContent>
             <div className="h-[300px] w-full">
               <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={GRADE_DISTRIBUTION_DATA} margin={{ top: 20, right: 10, bottom: 20, left: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                    <XAxis 
                      dataKey="grade" 
                      tick={{fontSize: 10}} 
                      axisLine={false} 
                      tickLine={false}
                    />
                    <YAxis 
                      fontSize={10} 
                      axisLine={false} 
                      tickLine={false} 
                      domain={[0, 8]}
                    />
                    <Tooltip cursor={{fill: 'transparent'}} />
                    <Bar dataKey="count" fill="#9ca3af" barSize={15} radius={[2, 2, 0, 0]}>
                      {
                        GRADE_DISTRIBUTION_DATA.map((entry, index) => (
                          <React.Fragment key={`cell-${index}`}>
                             {/* Label on top of bar */}
                             {/* Recharts labels are tricky in simple map, but tooltip works well */}
                          </React.Fragment>
                        ))
                      }
                    </Bar>
                 </BarChart>
               </ResponsiveContainer>
             </div>
           </CardContent>
        </Card>

      </div>
      
      {/* Footer / Expandable Hint */}
      <div className="w-full bg-[#800000]/60 text-white text-center py-2 rounded-md text-sm font-medium">
        Expand rows to see detailed course grade information
      </div>
    </div>
  );
}
