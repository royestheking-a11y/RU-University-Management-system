import { useState, useEffect } from 'react';
import { db, Section, User } from '../../services/mockData';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { toast } from 'sonner';
import { Check, X, Clock, Save, Lock, Search, Filter } from 'lucide-react';
import { Input } from '../../components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar';

interface AttendanceRecord {
    studentId: string;
    status: 'Present' | 'Absent' | 'Late' | 'Excused';
    remarks?: string;
}

export function Attendance() {
  const sections = db.getSections().filter(s => s.instructorName === 'Dr. Sarah Karim');
  
  // State
  const [selectedSectionId, setSelectedSectionId] = useState<string>(sections[0]?.id || '');
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [students, setStudents] = useState<User[]>([]);
  const [attendanceData, setAttendanceData] = useState<Record<string, AttendanceRecord['status']>>({});
  const [searchQuery, setSearchQuery] = useState('');

  // Load students when section changes
  useEffect(() => {
    if (selectedSectionId) {
        const fetchedStudents = db.getStudentsInSection(selectedSectionId);
        setStudents(fetchedStudents);
        
        // Initialize attendance as Present for all
        const initialAttendance: Record<string, AttendanceRecord['status']> = {};
        fetchedStudents.forEach(s => {
            initialAttendance[s.id] = 'Present';
        });
        setAttendanceData(initialAttendance);
    }
  }, [selectedSectionId]);

  const handleStatusChange = (studentId: string, status: AttendanceRecord['status']) => {
      setAttendanceData(prev => ({
          ...prev,
          [studentId]: status
      }));
  };

  const markAll = (status: AttendanceRecord['status']) => {
      const newData: Record<string, AttendanceRecord['status']> = {};
      students.forEach(s => {
          newData[s.id] = status;
      });
      setAttendanceData(newData);
  };

  const handleSave = () => {
      // In a real app, send to API
      console.log('Saving attendance:', { sectionId: selectedSectionId, date, attendanceData });
      toast.success("Attendance saved successfully", {
          description: `Recorded for ${students.length} students on ${date}`
      });
  };

  const handleLock = () => {
      toast.success("Attendance locked", {
          description: "No further changes can be made by students."
      });
  };

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.studentId?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusColor = (status: string) => {
      switch(status) {
          case 'Present': return 'bg-green-600 hover:bg-green-700';
          case 'Absent': return 'bg-red-600 hover:bg-red-700';
          case 'Late': return 'bg-yellow-600 hover:bg-yellow-700';
          case 'Excused': return 'bg-blue-600 hover:bg-blue-700';
          default: return 'bg-gray-200';
      }
  };

  if (sections.length === 0) {
      return (
          <div className="p-8 text-center text-gray-500">
              <h2 className="text-xl font-bold">No Classes Assigned</h2>
              <p>You need to be assigned to a section to take attendance.</p>
          </div>
      );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Attendance Management</h1>
        <p className="text-muted-foreground">Mark and monitor daily class attendance.</p>
      </div>

      {/* Control Bar */}
      <Card className="border-t-4 border-t-[#800000]">
          <CardHeader>
              <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
                  <div className="space-y-1">
                      <CardTitle>Class Session</CardTitle>
                      <CardDescription>Select course section and date.</CardDescription>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                      <div className="w-full sm:w-[250px]">
                        <Select value={selectedSectionId} onValueChange={setSelectedSectionId}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select Section" />
                            </SelectTrigger>
                            <SelectContent>
                                {sections.map(s => {
                                    const course = db.getCourses().find(c => c.id === s.courseId);
                                    return (
                                        <SelectItem key={s.id} value={s.id}>
                                            {course?.code} - Section {s.sectionName}
                                        </SelectItem>
                                    );
                                })}
                            </SelectContent>
                        </Select>
                      </div>
                      <input 
                          type="date" 
                          className="flex h-10 w-full sm:w-auto rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                      />
                  </div>
              </div>
          </CardHeader>
      </Card>

      {/* Main Content */}
      <Card>
          <CardContent className="p-6">
              {/* Toolbar */}
              <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
                  <div className="relative w-full md:w-72">
                      <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
                      <Input 
                        placeholder="Search student by name or ID..." 
                        className="pl-9"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                  </div>
                  <div className="flex gap-2 w-full md:w-auto">
                      <Button variant="outline" size="sm" onClick={() => markAll('Present')}>Mark All Present</Button>
                      <Button variant="outline" size="sm" onClick={() => markAll('Absent')}>Mark All Absent</Button>
                  </div>
              </div>

              {/* Table */}
              <div className="rounded-md border">
                  <Table>
                      <TableHeader className="bg-gray-50">
                          <TableRow>
                              <TableHead className="w-[80px]">Photo</TableHead>
                              <TableHead>Student Details</TableHead>
                              <TableHead>Status</TableHead>
                              <TableHead className="text-right">Actions</TableHead>
                          </TableRow>
                      </TableHeader>
                      <TableBody>
                          {filteredStudents.length > 0 ? (
                              filteredStudents.map(student => {
                                  const status = attendanceData[student.id] || 'Present';
                                  return (
                                      <TableRow key={student.id} className="hover:bg-gray-50/50">
                                          <TableCell>
                                              <Avatar className="h-10 w-10">
                                                  <AvatarImage src={student.avatarUrl} />
                                                  <AvatarFallback>{student.name.substring(0,2).toUpperCase()}</AvatarFallback>
                                              </Avatar>
                                          </TableCell>
                                          <TableCell>
                                              <div className="font-medium text-gray-900">{student.name}</div>
                                              <div className="text-sm text-gray-500">{student.studentId}</div>
                                          </TableCell>
                                          <TableCell>
                                              <Badge variant="outline" className={`
                                                  ${status === 'Present' ? 'border-green-200 text-green-700 bg-green-50' : ''}
                                                  ${status === 'Absent' ? 'border-red-200 text-red-700 bg-red-50' : ''}
                                                  ${status === 'Late' ? 'border-yellow-200 text-yellow-700 bg-yellow-50' : ''}
                                                  ${status === 'Excused' ? 'border-blue-200 text-blue-700 bg-blue-50' : ''}
                                              `}>
                                                  {status}
                                              </Badge>
                                          </TableCell>
                                          <TableCell className="text-right">
                                              <div className="flex justify-end gap-1">
                                                  {['Present', 'Late', 'Absent', 'Excused'].map((s) => (
                                                      <Button 
                                                          key={s}
                                                          size="sm" 
                                                          variant="ghost"
                                                          className={`h-8 w-8 p-0 rounded-full ${status === s ? getStatusColor(s) + ' text-white' : 'text-gray-500 hover:bg-gray-100'}`}
                                                          onClick={() => handleStatusChange(student.id, s as any)}
                                                          title={s}
                                                      >
                                                          {s.substring(0,1)}
                                                      </Button>
                                                  ))}
                                              </div>
                                          </TableCell>
                                      </TableRow>
                                  );
                              })
                          ) : (
                              <TableRow>
                                  <TableCell colSpan={4} className="h-24 text-center">
                                      {students.length === 0 ? "No students enrolled in this section." : "No students match your search."}
                                  </TableCell>
                              </TableRow>
                          )}
                      </TableBody>
                  </Table>
              </div>

              {/* Footer Actions */}
              <div className="flex justify-between items-center mt-6 pt-4 border-t">
                  <div className="text-sm text-gray-500">
                      Total: {filteredStudents.length} Students
                  </div>
                  <div className="flex gap-4">
                      <Button variant="outline" className="text-red-600 border-red-200 hover:bg-red-50" onClick={handleLock}>
                          <Lock className="mr-2 h-4 w-4" /> Lock Record
                      </Button>
                      <Button onClick={handleSave} className="bg-[#800000] hover:bg-[#600000]">
                          <Save className="mr-2 h-4 w-4" /> Save Attendance
                      </Button>
                  </div>
              </div>
          </CardContent>
      </Card>
    </div>
  );
}
