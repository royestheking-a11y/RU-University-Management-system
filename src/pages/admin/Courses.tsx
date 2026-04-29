import { useState } from 'react';
import { db, Course } from '../../services/mockData';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Button } from '../../components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Badge } from '../../components/ui/badge';
import { Search, Plus, BookOpen, Layers } from 'lucide-react';
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../../components/ui/dialog';
import { Label } from '../../components/ui/label';

export function Courses() {
  const [courses, setCourses] = useState<Course[]>(db.getCourses());
  const [search, setSearch] = useState('');
  const [openDialog, setOpenDialog] = useState(false);

  const filteredCourses = courses.filter(c => 
    c.title.toLowerCase().includes(search.toLowerCase()) || 
    c.code.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Course Management</h1>
        <p className="text-gray-500 mt-1">Manage curriculum, course catalog, and semester offerings.</p>
      </div>

      <div className="flex items-center justify-between gap-4">
          <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
              <Input 
                placeholder="Search courses..." 
                className="pl-9"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
          </div>
          <Button className="bg-[#800000] hover:bg-[#600000]" onClick={() => setOpenDialog(true)}>
            <Plus className="mr-2 h-4 w-4" /> New Course
          </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
          <Card>
              <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-500">Total Courses</CardTitle>
              </CardHeader>
              <CardContent>
                  <div className="text-2xl font-bold">{courses.length}</div>
              </CardContent>
          </Card>
          <Card>
              <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-500">Major Courses</CardTitle>
              </CardHeader>
              <CardContent>
                  <div className="text-2xl font-bold">{courses.filter(c => c.category === 'Major').length}</div>
              </CardContent>
          </Card>
          <Card>
              <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-500">GED/Minor</CardTitle>
              </CardHeader>
              <CardContent>
                  <div className="text-2xl font-bold">{courses.filter(c => c.category !== 'Major').length}</div>
              </CardContent>
          </Card>
      </div>

      <Card>
          <CardContent className="p-0">
              <Table>
                  <TableHeader>
                      <TableRow>
                          <TableHead>Code</TableHead>
                          <TableHead>Title</TableHead>
                          <TableHead>Credits</TableHead>
                          <TableHead>Type</TableHead>
                          <TableHead>Category</TableHead>
                          <TableHead>Prerequisites</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                  </TableHeader>
                  <TableBody>
                      {filteredCourses.map(course => (
                          <TableRow key={course.id}>
                              <TableCell className="font-mono font-medium">{course.code}</TableCell>
                              <TableCell>{course.title}</TableCell>
                              <TableCell>{course.credits}.0</TableCell>
                              <TableCell><Badge variant="outline">{course.type}</Badge></TableCell>
                              <TableCell>{course.category}</TableCell>
                              <TableCell className="text-xs text-gray-500">
                                  {course.prerequisites.length > 0 ? course.prerequisites.join(', ') : 'None'}
                              </TableCell>
                              <TableCell className="text-right">
                                  <Button variant="ghost" size="sm">Edit</Button>
                              </TableCell>
                          </TableRow>
                      ))}
                  </TableBody>
              </Table>
          </CardContent>
      </Card>

      <Dialog open={openDialog} onOpenChange={setOpenDialog}>
        <DialogContent>
            <DialogHeader>
                <DialogTitle>Create New Course</DialogTitle>
                <DialogDescription>Add a new course to the university catalog.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 gap-4 items-center">
                    <Label className="text-right">Code</Label>
                    <Input className="col-span-3" placeholder="CSE101" />
                </div>
                <div className="grid grid-cols-4 gap-4 items-center">
                    <Label className="text-right">Title</Label>
                    <Input className="col-span-3" placeholder="Intro to CS" />
                </div>
                 <div className="grid grid-cols-4 gap-4 items-center">
                    <Label className="text-right">Credits</Label>
                    <Input className="col-span-3" type="number" defaultValue="3" />
                </div>
            </div>
            <DialogFooter>
                <Button variant="outline" onClick={() => setOpenDialog(false)}>Cancel</Button>
                <Button className="bg-[#800000]" onClick={() => {
                    toast.success("Course created successfully");
                    setOpenDialog(false);
                }}>Create Course</Button>
            </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
