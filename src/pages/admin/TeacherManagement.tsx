import { useState } from 'react';
import { db } from '../../services/mockData';
import { Card, CardContent } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Button } from '../../components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Badge } from '../../components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../../components/ui/dropdown-menu';
import { Search, MoreHorizontal, UserPlus, Mail, Phone, BookOpen, GraduationCap } from 'lucide-react';
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../../components/ui/dialog';
import { Label } from '../../components/ui/label';

export function TeacherManagement() {
  const [users, setUsers] = useState(db.getUsers().filter(u => u.role === 'instructor'));
  const [search, setSearch] = useState('');
  const [openDialog, setOpenDialog] = useState(false);

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(search.toLowerCase()) || 
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
       <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Faculty Management</h1>
        <p className="text-muted-foreground">Manage professors, lecturers, and visiting faculty.</p>
      </div>

      <div className="flex items-center justify-between gap-4">
          <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
              <Input 
                placeholder="Search faculty..." 
                className="pl-9" 
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
          </div>
          <Button className="bg-[#800000] hover:bg-[#600000]" onClick={() => setOpenDialog(true)}>
            <UserPlus className="mr-2 h-4 w-4" /> Add Faculty
          </Button>
      </div>

      <Card>
          <CardContent className="p-0">
              <Table>
                  <TableHeader>
                      <TableRow>
                          <TableHead>Faculty Name</TableHead>
                          <TableHead>Designation</TableHead>
                          <TableHead>Department</TableHead>
                          <TableHead>Active Courses</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                  </TableHeader>
                  <TableBody>
                      {filteredUsers.length === 0 ? (
                          <TableRow>
                              <TableCell colSpan={6} className="text-center py-8 text-gray-500">
                                  No faculty members found.
                              </TableCell>
                          </TableRow>
                      ) : (
                        filteredUsers.map(user => (
                            <TableRow key={user.id}>
                                <TableCell>
                                    <div className="flex items-center gap-3">
                                        <div className="h-9 w-9 rounded-full bg-gray-100 flex items-center justify-center text-gray-500">
                                            {user.avatarUrl ? <img src={user.avatarUrl} className="h-full w-full rounded-full object-cover" /> : <GraduationCap className="h-5 w-5" />}
                                        </div>
                                        <div>
                                            <div className="font-medium">{user.name}</div>
                                            <div className="text-xs text-gray-500">{user.email}</div>
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell>Assistant Professor</TableCell>
                                <TableCell>CSE</TableCell>
                                <TableCell>
                                    <div className="flex gap-1">
                                        <Badge variant="secondary" className="text-xs">CSE201</Badge>
                                        <Badge variant="secondary" className="text-xs">CSE101</Badge>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <Badge className="bg-green-100 text-green-800 border-green-200">Active</Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem><BookOpen className="mr-2 h-4 w-4" /> Assign Course</DropdownMenuItem>
                                            <DropdownMenuItem><Mail className="mr-2 h-4 w-4" /> Send Email</DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))
                      )}
                  </TableBody>
              </Table>
          </CardContent>
      </Card>

      <Dialog open={openDialog} onOpenChange={setOpenDialog}>
        <DialogContent>
            <DialogHeader>
                <DialogTitle>Add New Faculty Member</DialogTitle>
                <DialogDescription>Create a new faculty account.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
                <div className="space-y-2">
                    <Label>Full Name</Label>
                    <Input placeholder="Dr. John Doe" />
                </div>
                <div className="space-y-2">
                    <Label>Email</Label>
                    <Input placeholder="john@rizqara.edu.bd" />
                </div>
                <div className="space-y-2">
                    <Label>Department</Label>
                    <Input placeholder="CSE" />
                </div>
            </div>
            <DialogFooter>
                <Button variant="outline" onClick={() => setOpenDialog(false)}>Cancel</Button>
                <Button className="bg-[#800000]" onClick={() => {
                    toast.success("Faculty member added");
                    setOpenDialog(false);
                }}>Add Member</Button>
            </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
