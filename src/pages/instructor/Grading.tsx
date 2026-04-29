import { useState, useEffect } from 'react';
import { db, User } from '../../services/mockData';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { toast } from 'sonner';
import { Save, FileCheck, AlertTriangle, Download } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '../../components/ui/alert';
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar';
import { Badge } from '../../components/ui/badge';

interface StudentGrade {
    studentId: string;
    attendance: number; // 10%
    quiz: number; // 10%
    mid: number; // 30%
    final: number; // 40%
    project: number; // 10%
}

export function Grading() {
  const sections = db.getSections().filter(s => s.instructorName === 'Dr. Sarah Karim');
  const [selectedSectionId, setSelectedSectionId] = useState<string>(sections[0]?.id || '');
  const [students, setStudents] = useState<User[]>([]);
  const [grades, setGrades] = useState<Record<string, StudentGrade>>({});

  useEffect(() => {
    if (selectedSectionId) {
        const fetchedStudents = db.getStudentsInSection(selectedSectionId);
        setStudents(fetchedStudents);
        
        // Initialize mock grades for real students
        const initialGrades: Record<string, StudentGrade> = {};
        fetchedStudents.forEach(s => {
            initialGrades[s.id] = {
                studentId: s.id,
                attendance: Math.floor(Math.random() * 5) + 5,
                quiz: Math.floor(Math.random() * 5) + 5,
                mid: Math.floor(Math.random() * 10) + 15,
                final: Math.floor(Math.random() * 10) + 25,
                project: Math.floor(Math.random() * 5) + 5,
            };
        });
        setGrades(initialGrades);
    }
  }, [selectedSectionId]);

  const handleGradeChange = (studentId: string, field: keyof StudentGrade, value: string) => {
      const numVal = parseFloat(value);
      if (isNaN(numVal)) return;

      setGrades(prev => ({
          ...prev,
          [studentId]: {
              ...prev[studentId],
              [field]: numVal
          }
      }));
  };

  const calculateTotal = (g: StudentGrade) => {
      if (!g) return 0;
      return g.attendance + g.quiz + g.mid + g.final + g.project;
  };
  
  const calculateGrade = (total: number) => {
      if (total >= 90) return 'A';
      if (total >= 85) return 'A-';
      if (total >= 80) return 'B+';
      if (total >= 75) return 'B';
      if (total >= 70) return 'B-';
      if (total >= 65) return 'C+';
      if (total >= 60) return 'C';
      if (total >= 50) return 'D';
      return 'F';
  };

  const getGradeColor = (grade: string) => {
      if (grade.startsWith('A')) return 'text-green-600 bg-green-50 border-green-200';
      if (grade.startsWith('B')) return 'text-blue-600 bg-blue-50 border-blue-200';
      if (grade.startsWith('C')) return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      if (grade === 'F') return 'text-red-600 bg-red-50 border-red-200';
      return 'text-gray-600 bg-gray-50 border-gray-200';
  };

  const handleSave = () => {
      toast.success("Grades saved successfully as draft.");
  };

  const handleSubmit = () => {
      toast.success("Grades submitted to Controller of Exams.");
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Grading & Assessments</h1>
        <p className="text-muted-foreground">Enter marks and submit final grades for approval.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-end justify-between bg-white p-4 rounded-lg border shadow-sm">
          <div className="space-y-2 flex-1 w-full md:w-auto">
              <label className="text-sm font-medium">Select Course Section</label>
              <Select value={selectedSectionId} onValueChange={setSelectedSectionId}>
                  <SelectTrigger className="w-full md:w-[300px]">
                      <SelectValue placeholder="Select Section" />
                  </SelectTrigger>
                  <SelectContent>
                      {sections.map(s => {
                           const course = db.getCourses().find(c => c.id === s.courseId);
                           return (
                               <SelectItem key={s.id} value={s.id}>{course?.code} - Section {s.sectionName}</SelectItem>
                           );
                      })}
                  </SelectContent>
              </Select>
          </div>
          <div className="flex gap-2 w-full md:w-auto">
             <Button variant="outline" onClick={handleSave}><Save className="mr-2 h-4 w-4" /> Save Draft</Button>
             <Button variant="outline"><Download className="mr-2 h-4 w-4" /> Export Excel</Button>
             <Button className="bg-[#800000] hover:bg-[#600000]" onClick={handleSubmit}><FileCheck className="mr-2 h-4 w-4" /> Final Submit</Button>
          </div>
      </div>

      <Alert variant="destructive" className="bg-amber-50 text-amber-900 border-amber-200">
          <AlertTriangle className="h-4 w-4 text-amber-600" />
          <AlertTitle>Grading Window Closing Soon</AlertTitle>
          <AlertDescription>
              Final grade submission deadline is <strong>30th October, 2023</strong>. Please ensure all marks are entered before then.
          </AlertDescription>
      </Alert>

      <Card>
          <CardContent className="pt-6">
              <div className="rounded-md border overflow-x-auto">
                  <Table>
                      <TableHeader className="bg-gray-50">
                          <TableRow>
                              <TableHead className="w-[250px]">Student</TableHead>
                              <TableHead className="w-[100px]">Attendance (10)</TableHead>
                              <TableHead className="w-[100px]">Quiz (10)</TableHead>
                              <TableHead className="w-[100px]">Project (10)</TableHead>
                              <TableHead className="w-[100px]">Midterm (30)</TableHead>
                              <TableHead className="w-[100px]">Final (40)</TableHead>
                              <TableHead className="w-[80px] text-right">Total (100)</TableHead>
                              <TableHead className="w-[80px] text-right">Grade</TableHead>
                          </TableRow>
                      </TableHeader>
                      <TableBody>
                          {students.length > 0 ? (
                              students.map(student => {
                                  const g = grades[student.id];
                                  if (!g) return null;
                                  
                                  const total = calculateTotal(g);
                                  const grade = calculateGrade(total);

                                  return (
                                      <TableRow key={student.id}>
                                          <TableCell>
                                              <div className="flex items-center gap-3">
                                                  <Avatar className="h-8 w-8">
                                                      <AvatarImage src={student.avatarUrl} />
                                                      <AvatarFallback>{student.name.substring(0,2)}</AvatarFallback>
                                                  </Avatar>
                                                  <div>
                                                      <div className="font-medium text-sm">{student.name}</div>
                                                      <div className="text-xs text-gray-500">{student.studentId}</div>
                                                  </div>
                                              </div>
                                          </TableCell>
                                          <TableCell>
                                              <Input 
                                                  type="number" 
                                                  value={g.attendance}
                                                  onChange={(e) => handleGradeChange(student.id, 'attendance', e.target.value)}
                                                  className="h-8 w-full"
                                                  max={10}
                                                  min={0}
                                              />
                                          </TableCell>
                                          <TableCell>
                                              <Input 
                                                  type="number" 
                                                  value={g.quiz}
                                                  onChange={(e) => handleGradeChange(student.id, 'quiz', e.target.value)}
                                                  className="h-8 w-full"
                                                  max={10}
                                              />
                                          </TableCell>
                                          <TableCell>
                                              <Input 
                                                  type="number" 
                                                  value={g.project}
                                                  onChange={(e) => handleGradeChange(student.id, 'project', e.target.value)}
                                                  className="h-8 w-full"
                                                  max={10}
                                              />
                                          </TableCell>
                                          <TableCell>
                                              <Input 
                                                  type="number" 
                                                  value={g.mid}
                                                  onChange={(e) => handleGradeChange(student.id, 'mid', e.target.value)}
                                                  className="h-8 w-full"
                                                  max={30}
                                              />
                                          </TableCell>
                                          <TableCell>
                                              <Input 
                                                  type="number" 
                                                  value={g.final}
                                                  onChange={(e) => handleGradeChange(student.id, 'final', e.target.value)}
                                                  className="h-8 w-full"
                                                  max={40}
                                              />
                                          </TableCell>
                                          <TableCell className="text-right font-bold text-gray-700">
                                              {total}
                                          </TableCell>
                                          <TableCell className="text-right">
                                              <Badge variant="outline" className={getGradeColor(grade)}>
                                                  {grade}
                                              </Badge>
                                          </TableCell>
                                      </TableRow>
                                  );
                              })
                          ) : (
                              <TableRow>
                                  <TableCell colSpan={8} className="text-center h-24">
                                      No students enrolled in this section.
                                  </TableCell>
                              </TableRow>
                          )}
                      </TableBody>
                  </Table>
              </div>
          </CardContent>
      </Card>
    </div>
  );
}
