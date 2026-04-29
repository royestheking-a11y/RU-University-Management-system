import { useState } from 'react';
import { db } from '../../services/mockData';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Badge } from '../../components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar';
import { Check, X, Search, Filter } from 'lucide-react';
import { Input } from '../../components/ui/input';
import { toast } from 'sonner';

export function InstructorAdvising() {
  const currentUser = db.getCurrentUser();
  // Mock getting students advised by this instructor
  const students = db.getUsers().filter(u => u.role === 'student' && u.advisorName === currentUser.name);
  
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Mock advising data - in real app, query by student ID
  // We'll generate some dummy pre-registration data for the view
  const [registrations, setRegistrations] = useState([
      { id: 'r1', studentId: 'user-1', courseCode: 'CSE301', title: 'Database Systems', credit: 3, section: 'A', status: 'Pending' },
      { id: 'r2', studentId: 'user-1', courseCode: 'CSE302', title: 'Software Engineering', credit: 3, section: 'B', status: 'Pending' },
      { id: 'r3', studentId: 'user-1', courseCode: 'GED101', title: 'History', credit: 3, section: 'A', status: 'Pending' },
      { id: 'r4', studentId: 'user-99', courseCode: 'CSE101', title: 'Intro to CS', credit: 3, section: 'C', status: 'Pending' },
  ]);

  const filteredStudents = students.filter(s => 
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      s.studentId?.includes(searchTerm)
  );

  const handleApprove = (regId: string) => {
      setRegistrations(prev => prev.map(r => r.id === regId ? { ...r, status: 'Approved' } : r));
      toast.success("Course approved");
  };

  const handleReject = (regId: string) => {
      setRegistrations(prev => prev.map(r => r.id === regId ? { ...r, status: 'Rejected' } : r));
      toast.error("Course rejected");
  };

  const handleApproveAll = (studentId: string) => {
      setRegistrations(prev => prev.map(r => r.studentId === studentId && r.status === 'Pending' ? { ...r, status: 'Approved' } : r));
      toast.success("All pending courses approved");
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Student Advising</h1>
        <p className="text-muted-foreground">Manage course approvals for your advisees.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Student List */}
          <Card className="md:col-span-1 h-[600px] flex flex-col">
              <CardHeader className="pb-3">
                  <CardTitle className="text-lg">Advisees</CardTitle>
                  <div className="relative">
                      <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
                      <Input 
                        placeholder="Search student..." 
                        className="pl-9" 
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                      />
                  </div>
              </CardHeader>
              <CardContent className="flex-1 overflow-y-auto p-0">
                  <div className="divide-y divide-gray-100">
                      {filteredStudents.map(student => (
                          <div 
                            key={student.id} 
                            onClick={() => setSelectedStudentId(student.id)}
                            className={`p-4 flex items-center gap-3 cursor-pointer hover:bg-gray-50 transition-colors ${selectedStudentId === student.id ? 'bg-purple-50 border-l-4 border-purple-600' : ''}`}
                          >
                              <Avatar className="h-10 w-10">
                                  <AvatarImage src={student.avatarUrl} />
                                  <AvatarFallback>{student.name.substring(0,2)}</AvatarFallback>
                              </Avatar>
                              <div>
                                  <p className="font-medium text-sm text-gray-900">{student.name}</p>
                                  <p className="text-xs text-gray-500">{student.studentId}</p>
                              </div>
                              {registrations.some(r => r.studentId === student.id && r.status === 'Pending') && (
                                  <div className="ml-auto h-2 w-2 rounded-full bg-orange-500" />
                              )}
                          </div>
                      ))}
                      {filteredStudents.length === 0 && (
                          <div className="p-8 text-center text-gray-500 text-sm">No students found</div>
                      )}
                  </div>
              </CardContent>
          </Card>

          {/* Advising Panel */}
          <Card className="md:col-span-2">
              <CardHeader className="border-b border-gray-100">
                  {selectedStudentId ? (
                      <div className="flex items-center justify-between">
                          <div>
                              <CardTitle>{students.find(s => s.id === selectedStudentId)?.name}</CardTitle>
                              <CardDescription>Fall 2023 Preregistration</CardDescription>
                          </div>
                          <div className="flex gap-2">
                              <Button size="sm" variant="outline">
                                  <Filter className="mr-2 h-4 w-4" /> View Transcript
                              </Button>
                              <Button size="sm" className="bg-[#800000]" onClick={() => handleApproveAll(selectedStudentId)}>
                                  Approve All
                              </Button>
                          </div>
                      </div>
                  ) : (
                      <div className="text-center py-2 text-gray-500">Select a student to view details</div>
                  )}
              </CardHeader>
              <CardContent className="p-0">
                  {selectedStudentId ? (
                      <Table>
                          <TableHeader>
                              <TableRow>
                                  <TableHead>Course Code</TableHead>
                                  <TableHead>Course Title</TableHead>
                                  <TableHead className="text-center">Credit</TableHead>
                                  <TableHead className="text-center">Section</TableHead>
                                  <TableHead>Status</TableHead>
                                  <TableHead className="text-right">Action</TableHead>
                              </TableRow>
                          </TableHeader>
                          <TableBody>
                              {registrations.filter(r => r.studentId === selectedStudentId).map(reg => (
                                  <TableRow key={reg.id}>
                                      <TableCell className="font-bold">{reg.courseCode}</TableCell>
                                      <TableCell>{reg.title}</TableCell>
                                      <TableCell className="text-center">{reg.credit}</TableCell>
                                      <TableCell className="text-center">{reg.section}</TableCell>
                                      <TableCell>
                                          <Badge className={
                                              reg.status === 'Approved' ? 'bg-green-100 text-green-800' :
                                              reg.status === 'Rejected' ? 'bg-red-100 text-red-800' :
                                              'bg-yellow-100 text-yellow-800'
                                          }>
                                              {reg.status}
                                          </Badge>
                                      </TableCell>
                                      <TableCell className="text-right">
                                          {reg.status === 'Pending' && (
                                              <div className="flex justify-end gap-2">
                                                  <Button size="icon" variant="ghost" className="h-8 w-8 text-green-600 hover:bg-green-50" onClick={() => handleApprove(reg.id)}>
                                                      <Check className="h-4 w-4" />
                                                  </Button>
                                                  <Button size="icon" variant="ghost" className="h-8 w-8 text-red-600 hover:bg-red-50" onClick={() => handleReject(reg.id)}>
                                                      <X className="h-4 w-4" />
                                                  </Button>
                                              </div>
                                          )}
                                      </TableCell>
                                  </TableRow>
                              ))}
                              {registrations.filter(r => r.studentId === selectedStudentId).length === 0 && (
                                  <TableRow>
                                      <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                                          No courses registered for this semester.
                                      </TableCell>
                                  </TableRow>
                              )}
                          </TableBody>
                      </Table>
                  ) : (
                      <div className="flex flex-col items-center justify-center h-[400px] text-gray-400">
                          <Search className="h-16 w-16 mb-4 opacity-20" />
                          <p>Select a student from the list to start advising.</p>
                      </div>
                  )}
              </CardContent>
          </Card>
      </div>
    </div>
  );
}
