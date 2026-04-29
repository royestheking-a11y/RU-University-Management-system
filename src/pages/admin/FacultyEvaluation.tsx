import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Badge } from '../../components/ui/badge';
import { Star, Download, Filter } from 'lucide-react';
import { Progress } from '../../components/ui/progress';

export function FacultyEvaluation() {
  const evaluations = [
      { id: 1, faculty: 'Dr. Sarah Karim', dept: 'CSE', course: 'CSE201', term: 'Fall 2023', rating: 4.8, responses: 42, status: 'Excellent' },
      { id: 2, faculty: 'Prof. Rahman', dept: 'EEE', course: 'EEE101', term: 'Fall 2023', rating: 3.5, responses: 38, status: 'Needs Improvement' },
      { id: 3, faculty: 'Ms. Ayesha', dept: 'ENG', course: 'ENG101', term: 'Fall 2023', rating: 4.5, responses: 50, status: 'Good' },
      { id: 4, faculty: 'Mr. John Doe', dept: 'CSE', course: 'CSE101', term: 'Fall 2023', rating: 4.2, responses: 35, status: 'Good' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Faculty Evaluation</h1>
        <p className="text-gray-500 mt-1">Review student feedback and teaching performance metrics.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
          <Card>
              <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-500">Average Rating</CardTitle>
              </CardHeader>
              <CardContent>
                  <div className="flex items-center gap-2">
                      <span className="text-3xl font-bold">4.25</span>
                      <Star className="h-5 w-5 text-yellow-500 fill-current" />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">Across all departments</p>
              </CardContent>
          </Card>
          <Card>
              <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-500">Response Rate</CardTitle>
              </CardHeader>
              <CardContent>
                  <div className="text-3xl font-bold">85%</div>
                  <Progress value={85} className="mt-2 h-2" />
              </CardContent>
          </Card>
          <Card>
              <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-500">Top Performer</CardTitle>
              </CardHeader>
              <CardContent>
                  <div className="text-lg font-bold">Dr. Sarah Karim</div>
                  <p className="text-xs text-muted-foreground">CSE Dept (4.8/5.0)</p>
              </CardContent>
          </Card>
      </div>

      <div className="flex justify-end gap-2">
          <Button variant="outline" size="sm"><Filter className="mr-2 h-4 w-4" /> Filter by Dept</Button>
          <Button variant="outline" size="sm"><Download className="mr-2 h-4 w-4" /> Export Report</Button>
      </div>

      <Card>
          <CardContent className="p-0">
              <Table>
                  <TableHeader>
                      <TableRow>
                          <TableHead>Faculty Name</TableHead>
                          <TableHead>Department</TableHead>
                          <TableHead>Course</TableHead>
                          <TableHead className="text-center">Responses</TableHead>
                          <TableHead className="text-center">Rating (5.0)</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                  </TableHeader>
                  <TableBody>
                      {evaluations.map(evalItem => (
                          <TableRow key={evalItem.id}>
                              <TableCell className="font-medium">{evalItem.faculty}</TableCell>
                              <TableCell>{evalItem.dept}</TableCell>
                              <TableCell>{evalItem.course}</TableCell>
                              <TableCell className="text-center">{evalItem.responses}</TableCell>
                              <TableCell className="text-center font-bold">
                                  <div className="flex items-center justify-center gap-1">
                                      {evalItem.rating}
                                      <Star className="h-3 w-3 text-yellow-500 fill-current" />
                                  </div>
                              </TableCell>
                              <TableCell>
                                  <Badge className={
                                      evalItem.rating >= 4.5 ? "bg-green-100 text-green-800" :
                                      evalItem.rating >= 3.8 ? "bg-blue-100 text-blue-800" :
                                      "bg-yellow-100 text-yellow-800"
                                  }>{evalItem.status}</Badge>
                              </TableCell>
                              <TableCell className="text-right">
                                  <Button variant="ghost" size="sm">Details</Button>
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
