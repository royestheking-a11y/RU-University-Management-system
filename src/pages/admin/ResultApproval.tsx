import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Badge } from '../../components/ui/badge';
import { CheckCircle, XCircle, FileText, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

export function ResultApproval() {
  // Mock data for results pending approval
  const pendingResults = [
      { id: 1, courseCode: 'CSE201', courseTitle: 'Data Structures', section: 'A', instructor: 'Dr. Sarah Karim', totalStudents: 42, avgGPA: 3.45, status: 'Pending' },
      { id: 2, courseCode: 'EEE101', courseTitle: 'Electrical Circuits', section: 'B', instructor: 'Prof. Rahman', totalStudents: 38, avgGPA: 2.98, status: 'Pending' },
      { id: 3, courseCode: 'ENG101', courseTitle: 'English Foundation', section: 'A', instructor: 'Ms. Ayesha', totalStudents: 50, avgGPA: 3.80, status: 'Review Needed' },
  ];

  const handleApprove = (id: number) => {
      toast.success(`Results for Course #${id} approved and published.`);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Result Approval</h1>
        <p className="text-gray-500 mt-1">Review and publish semester grades submitted by faculty.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card className="bg-orange-50 border-orange-100">
              <CardContent className="p-6 flex items-center gap-4">
                  <div className="h-10 w-10 bg-orange-100 rounded-full flex items-center justify-center text-orange-600">
                      <AlertCircle className="h-6 w-6" />
                  </div>
                  <div>
                      <div className="text-2xl font-bold text-orange-800">12</div>
                      <div className="text-sm text-orange-600">Pending Approval</div>
                  </div>
              </CardContent>
          </Card>
           <Card className="bg-green-50 border-green-100">
              <CardContent className="p-6 flex items-center gap-4">
                  <div className="h-10 w-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                      <CheckCircle className="h-6 w-6" />
                  </div>
                  <div>
                      <div className="text-2xl font-bold text-green-800">45</div>
                      <div className="text-sm text-green-600">Published</div>
                  </div>
              </CardContent>
          </Card>
      </div>

      <Card>
          <CardHeader>
              <CardTitle>Pending Grade Sheets</CardTitle>
              <CardDescription>Grade sheets waiting for Academic Admin approval.</CardDescription>
          </CardHeader>
          <CardContent>
              <Table>
                  <TableHeader>
                      <TableRow>
                          <TableHead>Course</TableHead>
                          <TableHead>Section</TableHead>
                          <TableHead>Instructor</TableHead>
                          <TableHead className="text-center">Students</TableHead>
                          <TableHead className="text-center">Avg GPA</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                  </TableHeader>
                  <TableBody>
                      {pendingResults.map(result => (
                          <TableRow key={result.id}>
                              <TableCell>
                                  <div className="font-medium">{result.courseCode}</div>
                                  <div className="text-xs text-gray-500">{result.courseTitle}</div>
                              </TableCell>
                              <TableCell>{result.section}</TableCell>
                              <TableCell>{result.instructor}</TableCell>
                              <TableCell className="text-center">{result.totalStudents}</TableCell>
                              <TableCell className="text-center font-bold">{result.avgGPA}</TableCell>
                              <TableCell>
                                  {result.status === 'Review Needed' ? 
                                    <Badge variant="destructive">Review Needed</Badge> : 
                                    <Badge className="bg-orange-100 text-orange-800 border-orange-200">Pending</Badge>
                                  }
                              </TableCell>
                              <TableCell className="text-right">
                                  <div className="flex justify-end gap-2">
                                      <Button variant="outline" size="sm">
                                          <FileText className="h-4 w-4 mr-1" /> View
                                      </Button>
                                      <Button size="sm" className="bg-[#800000] hover:bg-[#600000]" onClick={() => handleApprove(result.id)}>
                                          Approve
                                      </Button>
                                  </div>
                              </TableCell>
                          </TableRow>
                      ))}
                  </TableBody>
              </Table>
          </CardContent>
      </Card>
    </div>
  );
}
