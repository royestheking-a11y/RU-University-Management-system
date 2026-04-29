import { useState } from 'react';
import { db } from '../../services/mockData';
import { Card, CardContent } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Button } from '../../components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Badge } from '../../components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../../components/ui/dropdown-menu';
import { Search, MoreHorizontal, ShieldBan, RefreshCw, Pencil, UserPlus, BookOpen, FileText, CheckSquare, CreditCard, List, Calendar, GraduationCap } from 'lucide-react';
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../../components/ui/dialog';
import { Label } from '../../components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';

export function StudentManagement() {
  const currentUser = db.getCurrentUser();
  const role = currentUser.role;

  // Permission Logic
  const canViewAcademics = ['superadmin', 'admin_academic', 'admin_registrar', 'admin_dept', 'admin'].includes(role);
  const canViewResults = ['superadmin', 'admin_academic', 'admin_registrar', 'admin'].includes(role);
  const canViewFinance = ['superadmin', 'admin_finance', 'admin'].includes(role);
  const canEditProfile = ['superadmin', 'admin_registrar', 'admin'].includes(role);

  const [users, setUsers] = useState(db.getUsers().filter(u => u.role === 'student'));
  const [search, setSearch] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [editingUser, setEditingUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('profile');

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(search.toLowerCase()) || 
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleEdit = (user: any) => {
    setEditingUser(user);
    setActiveTab('profile');
    setOpenDialog(true);
  };

  const handleAdd = () => {
    setEditingUser(null);
    setActiveTab('profile');
    setOpenDialog(true);
  };

  const handleSave = () => {
    toast.success(editingUser ? "Student profile updated" : "New student admitted");
    setOpenDialog(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
       <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Student Management</h1>
        <p className="text-muted-foreground">Manage admissions, preregistrations, advising, results, and accounts.</p>
      </div>

      <div className="flex items-center justify-between gap-4">
          <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
              <Input 
                placeholder="Search by name, ID or email..." 
                className="pl-9" 
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
          </div>
          {canEditProfile && (
            <Button className="bg-[#800000] hover:bg-[#600000]" onClick={handleAdd}>
                <UserPlus className="mr-2 h-4 w-4" /> Admit Student
            </Button>
          )}
      </div>

      <Card>
          <CardContent className="p-0">
              <Table>
                  <TableHeader>
                      <TableRow>
                          <TableHead>Student ID</TableHead>
                          <TableHead>Name / Email</TableHead>
                          <TableHead>Program</TableHead>
                          <TableHead>Batch</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                  </TableHeader>
                  <TableBody>
                      {filteredUsers.map(user => (
                          <TableRow key={user.id}>
                              <TableCell className="font-mono">{user.studentId || '2023200010063'}</TableCell>
                              <TableCell>
                                  <div className="font-medium">{user.name}</div>
                                  <div className="text-xs text-gray-500">{user.email}</div>
                              </TableCell>
                              <TableCell>{user.program || 'BSc in CSE'}</TableCell>
                              <TableCell>18th</TableCell>
                              <TableCell>
                                  <Badge className="bg-green-100 text-green-800 border-green-200">Active</Badge>
                              </TableCell>
                              <TableCell className="text-right">
                                  <DropdownMenu>
                                      <DropdownMenuTrigger asChild>
                                          <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>
                                      </DropdownMenuTrigger>
                                      <DropdownMenuContent align="end" className="w-56">
                                          <DropdownMenuItem onClick={() => handleEdit(user)}>
                                              <Pencil className="mr-2 h-4 w-4" /> View Details
                                          </DropdownMenuItem>
                                          
                                          {canEditProfile && (
                                            <>
                                                <div className="h-px bg-gray-100 my-1" />
                                                <DropdownMenuItem onClick={() => toast.success(`Password reset link sent to ${user.email}`)}>
                                                    <RefreshCw className="mr-2 h-4 w-4" /> Reset Password
                                                </DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => toast.error('Account blocked')} className="text-red-600">
                                                    <ShieldBan className="mr-2 h-4 w-4" /> Block Account
                                                </DropdownMenuItem>
                                            </>
                                          )}
                                      </DropdownMenuContent>
                                  </DropdownMenu>
                              </TableCell>
                          </TableRow>
                      ))}
                  </TableBody>
              </Table>
          </CardContent>
      </Card>

      <Dialog open={openDialog} onOpenChange={setOpenDialog}>
        <DialogContent className="max-w-4xl h-[80vh] flex flex-col p-0">
            <DialogHeader className="px-6 py-4 border-b">
                <DialogTitle>{editingUser ? `Manage Student: ${editingUser.name}` : 'Admit New Student'}</DialogTitle>
                <DialogDescription>
                    {editingUser ? 'Full control over academic and financial records.' : 'Enter details for the new student admission.'}
                </DialogDescription>
            </DialogHeader>
            
            <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
                <div className="px-6 pt-2 border-b bg-gray-50/50">
                    <TabsList className="bg-transparent p-0 h-auto gap-6">
                        <TabsTrigger value="profile" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-[#800000] rounded-none px-0 py-3">Profile</TabsTrigger>
                        
                        {canViewAcademics && (
                            <TabsTrigger value="academics" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-[#800000] rounded-none px-0 py-3">Academics</TabsTrigger>
                        )}
                        
                        {canViewResults && (
                            <TabsTrigger value="results" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-[#800000] rounded-none px-0 py-3">Results & Grades</TabsTrigger>
                        )}
                        
                        {canViewFinance && (
                            <TabsTrigger value="finance" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-[#800000] rounded-none px-0 py-3">Finance</TabsTrigger>
                        )}
                    </TabsList>
                </div>

                <div className="flex-1 overflow-y-auto p-6">
                    <TabsContent value="profile" className="m-0 space-y-6">
                        <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label>Full Name</Label>
                                <Input defaultValue={editingUser?.name} readOnly={!canEditProfile} />
                            </div>
                            <div className="space-y-2">
                                <Label>Student ID</Label>
                                <Input defaultValue={editingUser?.studentId} disabled={!!editingUser} readOnly={!canEditProfile} />
                            </div>
                            <div className="space-y-2">
                                <Label>Email Address</Label>
                                <Input defaultValue={editingUser?.email} readOnly={!canEditProfile} />
                            </div>
                            <div className="space-y-2">
                                <Label>Phone Number</Label>
                                <Input defaultValue="+880 1712 345678" readOnly={!canEditProfile} />
                            </div>
                            <div className="space-y-2">
                                <Label>Program</Label>
                                <Input defaultValue={editingUser?.program || "BSc in CSE"} readOnly={!canEditProfile} />
                            </div>
                            <div className="space-y-2">
                                <Label>Batch</Label>
                                <Input defaultValue="18th" readOnly={!canEditProfile} />
                            </div>
                             <div className="space-y-2">
                                <Label>Assigned Advisor</Label>
                                <Input defaultValue={editingUser?.advisorName || "Dr. Sarah Karim"} readOnly={!canEditProfile} />
                            </div>
                            <div className="space-y-2">
                                <Label>Admission Date</Label>
                                <Input type="date" defaultValue="2023-01-15" readOnly={!canEditProfile} />
                            </div>
                        </div>
                    </TabsContent>

                    {canViewAcademics && (
                    <TabsContent value="academics" className="m-0 space-y-6">
                        <div className="flex gap-4 mb-4">
                            <Card className="flex-1 bg-purple-50 border-purple-100">
                                <CardContent className="p-4">
                                    <div className="text-sm text-purple-600 font-medium">Credits Completed</div>
                                    <div className="text-2xl font-bold text-purple-800">45.0</div>
                                </CardContent>
                            </Card>
                            <Card className="flex-1 bg-blue-50 border-blue-100">
                                <CardContent className="p-4">
                                    <div className="text-sm text-blue-600 font-medium">Current Enrolled</div>
                                    <div className="text-2xl font-bold text-blue-800">12.0 Credits</div>
                                </CardContent>
                            </Card>
                        </div>
                        
                        <div>
                            <h3 className="text-sm font-bold mb-3">Current Semester (Spring 2024)</h3>
                            <Table className="border rounded-md">
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Course</TableHead>
                                        <TableHead>Section</TableHead>
                                        <TableHead>Schedule</TableHead>
                                        <TableHead>Status</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    <TableRow>
                                        <TableCell className="font-medium">CSE201</TableCell>
                                        <TableCell>A</TableCell>
                                        <TableCell>Sun-Tue 10:00</TableCell>
                                        <TableCell><Badge className="bg-green-100 text-green-800">Enrolled</Badge></TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell className="font-medium">EEE101</TableCell>
                                        <TableCell>B</TableCell>
                                        <TableCell>Mon-Wed 14:00</TableCell>
                                        <TableCell><Badge className="bg-green-100 text-green-800">Enrolled</Badge></TableCell>
                                    </TableRow>
                                </TableBody>
                            </Table>
                        </div>
                    </TabsContent>
                    )}

                    {canViewResults && (
                    <TabsContent value="results" className="m-0 space-y-6">
                        <div className="flex gap-4 mb-4">
                            <Card className="flex-1 bg-yellow-50 border-yellow-100">
                                <CardContent className="p-4">
                                    <div className="text-sm text-yellow-600 font-medium">CGPA</div>
                                    <div className="text-3xl font-bold text-yellow-800">3.75</div>
                                </CardContent>
                            </Card>
                        </div>

                         <div>
                            <h3 className="text-sm font-bold mb-3">Academic History</h3>
                            <Table className="border rounded-md">
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Semester</TableHead>
                                        <TableHead>Course</TableHead>
                                        <TableHead className="text-right">Grade</TableHead>
                                        <TableHead className="text-right">GPA</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    <TableRow>
                                        <TableCell>Fall 2023</TableCell>
                                        <TableCell>CSE101</TableCell>
                                        <TableCell className="text-right font-bold">A+</TableCell>
                                        <TableCell className="text-right">4.00</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell>Fall 2023</TableCell>
                                        <TableCell>ENG101</TableCell>
                                        <TableCell className="text-right font-bold">A-</TableCell>
                                        <TableCell className="text-right">3.50</TableCell>
                                    </TableRow>
                                </TableBody>
                            </Table>
                        </div>
                    </TabsContent>
                    )}

                    {canViewFinance && (
                    <TabsContent value="finance" className="m-0 space-y-6">
                        <div className="flex gap-4 mb-4">
                            <Card className="flex-1 bg-red-50 border-red-100">
                                <CardContent className="p-4">
                                    <div className="text-sm text-red-600 font-medium">Outstanding Dues</div>
                                    <div className="text-2xl font-bold text-red-800">15,000 BDT</div>
                                </CardContent>
                            </Card>
                        </div>
                        
                        <div>
                            <h3 className="text-sm font-bold mb-3">Recent Transactions</h3>
                            <Table className="border rounded-md">
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Date</TableHead>
                                        <TableHead>Description</TableHead>
                                        <TableHead className="text-right">Amount</TableHead>
                                        <TableHead className="text-right">Type</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    <TableRow>
                                        <TableCell>2024-01-10</TableCell>
                                        <TableCell>Semester Fee Spring 24</TableCell>
                                        <TableCell className="text-right font-bold">45,000</TableCell>
                                        <TableCell className="text-right"><Badge variant="outline">Debit</Badge></TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell>2024-01-15</TableCell>
                                        <TableCell>Bkash Payment</TableCell>
                                        <TableCell className="text-right font-bold text-green-600">30,000</TableCell>
                                        <TableCell className="text-right"><Badge className="bg-green-100 text-green-800">Credit</Badge></TableCell>
                                    </TableRow>
                                </TableBody>
                            </Table>
                        </div>
                    </TabsContent>
                    )}
                </div>

                <DialogFooter className="px-6 py-4 border-t mt-auto">
                    <Button variant="outline" onClick={() => setOpenDialog(false)}>Cancel</Button>
                    {canEditProfile && (
                        <Button className="bg-[#800000] hover:bg-[#600000]" onClick={handleSave}>Save Changes</Button>
                    )}
                </DialogFooter>
            </Tabs>
        </DialogContent>
      </Dialog>
    </div>
  );
}
