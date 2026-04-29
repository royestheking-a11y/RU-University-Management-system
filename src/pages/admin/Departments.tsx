import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Badge } from '../../components/ui/badge';
import { Building2, Users, BookOpen, GraduationCap, ArrowRight } from 'lucide-react';

export function DepartmentManagement() {
  const departments = [
      { id: 'CSE', name: 'Computer Science & Engineering', head: 'Dr. Sarah Karim', faculty: 25, students: 1200, courses: 45 },
      { id: 'EEE', name: 'Electrical & Electronic Engineering', head: 'Prof. Rahman', faculty: 20, students: 850, courses: 38 },
      { id: 'BBA', name: 'Bachelor of Business Administration', head: 'Dr. Yunus', faculty: 18, students: 950, courses: 40 },
      { id: 'ENG', name: 'English', head: 'Ms. Ayesha', faculty: 12, students: 400, courses: 15 },
      { id: 'LAW', name: 'Law & Justice', head: 'Barrister Kamal', faculty: 8, students: 350, courses: 12 },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Department Management</h1>
        <p className="text-gray-500 mt-1">Overview of all academic departments and resource allocation.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {departments.slice(0, 4).map((dept, i) => (
              <Card key={i} className="hover:shadow-md transition-shadow">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">
                          {dept.id}
                      </CardTitle>
                      <Building2 className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                      <div className="text-2xl font-bold">{dept.students}</div>
                      <p className="text-xs text-muted-foreground">Students Enrolled</p>
                  </CardContent>
              </Card>
          ))}
      </div>

      <Card>
          <CardHeader>
              <CardTitle>Department Directory</CardTitle>
              <CardDescription>Manage department heads and academic metrics.</CardDescription>
          </CardHeader>
          <CardContent>
              <Table>
                  <TableHeader>
                      <TableRow>
                          <TableHead>Code</TableHead>
                          <TableHead>Department Name</TableHead>
                          <TableHead>Head of Dept</TableHead>
                          <TableHead className="text-center">Faculty</TableHead>
                          <TableHead className="text-center">Students</TableHead>
                          <TableHead className="text-center">Courses</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                  </TableHeader>
                  <TableBody>
                      {departments.map(dept => (
                          <TableRow key={dept.id}>
                              <TableCell className="font-bold">{dept.id}</TableCell>
                              <TableCell className="font-medium">{dept.name}</TableCell>
                              <TableCell>{dept.head}</TableCell>
                              <TableCell className="text-center">{dept.faculty}</TableCell>
                              <TableCell className="text-center">{dept.students}</TableCell>
                              <TableCell className="text-center">{dept.courses}</TableCell>
                              <TableCell className="text-right">
                                  <Button variant="ghost" size="sm">
                                      View Details <ArrowRight className="ml-2 h-4 w-4" />
                                  </Button>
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
