import { useState } from 'react';
import { db } from '../../services/mockData';
import { Card, CardContent } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Button } from '../../components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Badge } from '../../components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../../components/ui/dropdown-menu';
import { Search, MoreHorizontal, ShieldBan, RefreshCw, Pencil, UserPlus, Shield } from 'lucide-react';
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../../components/ui/dialog';
import { Label } from '../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';

export function UserManagement() {
  const [users, setUsers] = useState(db.getUsers().filter(u => u.role !== 'student')); // Only staff/faculty
  const [search, setSearch] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [editingUser, setEditingUser] = useState<any>(null);

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(search.toLowerCase()) || 
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleEdit = (user: any) => {
    setEditingUser(user);
    setOpenDialog(true);
  };

  const handleAdd = () => {
    setEditingUser(null);
    setOpenDialog(true);
  };

  const handleSave = () => {
    toast.success(editingUser ? "User updated successfully" : "New user created successfully");
    setOpenDialog(false);
  };

  const getRoleBadge = (role: string) => {
      switch(role) {
          case 'superadmin': return <Badge className="bg-red-100 text-red-800 border-red-200">Super Admin</Badge>;
          case 'admin_academic': return <Badge className="bg-blue-100 text-blue-800 border-blue-200">Academic Admin</Badge>;
          case 'admin_finance': return <Badge className="bg-purple-100 text-purple-800 border-purple-200">Finance Admin</Badge>;
          case 'admin_registrar': return <Badge className="bg-cyan-100 text-cyan-800 border-cyan-200">Registrar Admin</Badge>;
          case 'instructor': return <Badge className="bg-orange-100 text-orange-800 border-orange-200">Faculty</Badge>;
          default: return <Badge variant="outline">{role}</Badge>;
      }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
       <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Access Control & User Management</h1>
        <p className="text-muted-foreground">Manage system administrators, faculty members, and staff permissions.</p>
      </div>

      <div className="flex items-center justify-between gap-4">
          <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
              <Input 
                placeholder="Search staff..." 
                className="pl-9" 
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
          </div>
          <Button className="bg-[#800000] hover:bg-[#600000]" onClick={handleAdd}>
              <Shield className="mr-2 h-4 w-4" /> Create Admin User
          </Button>
      </div>

      <Card>
          <CardContent className="p-0">
              <Table>
                  <TableHeader>
                      <TableRow>
                          <TableHead>User ID</TableHead>
                          <TableHead>Name</TableHead>
                          <TableHead>Email</TableHead>
                          <TableHead>Role</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                  </TableHeader>
                  <TableBody>
                      {filteredUsers.map(user => (
                          <TableRow key={user.id}>
                              <TableCell className="font-mono text-xs">{user.id}</TableCell>
                              <TableCell className="font-medium">{user.name}</TableCell>
                              <TableCell>{user.email}</TableCell>
                              <TableCell>{getRoleBadge(user.role)}</TableCell>
                              <TableCell>
                                  <Badge className="bg-green-100 text-green-800 border-green-200">Active</Badge>
                              </TableCell>
                              <TableCell className="text-right">
                                  <DropdownMenu>
                                      <DropdownMenuTrigger asChild>
                                          <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>
                                      </DropdownMenuTrigger>
                                      <DropdownMenuContent align="end">
                                          <DropdownMenuItem onClick={() => handleEdit(user)}>
                                              <Pencil className="mr-2 h-4 w-4" /> Edit Role
                                          </DropdownMenuItem>
                                          <DropdownMenuItem onClick={() => toast.success(`Password reset for ${user.name}`)}>
                                              <RefreshCw className="mr-2 h-4 w-4" /> Reset Password
                                          </DropdownMenuItem>
                                          {user.role !== 'superadmin' && (
                                              <DropdownMenuItem onClick={() => toast.error('User access revoked')} className="text-red-600">
                                                  <ShieldBan className="mr-2 h-4 w-4" /> Revoke Access
                                              </DropdownMenuItem>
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
        <DialogContent>
            <DialogHeader>
                <DialogTitle>{editingUser ? 'Edit User Permissions' : 'Create New System User'}</DialogTitle>
                <DialogDescription>
                    Assign roles and permissions. This grants high-level access to the system.
                </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
                <div className="space-y-2">
                    <Label>Full Name</Label>
                    <Input defaultValue={editingUser?.name} placeholder="e.g. Dr. John Smith" />
                </div>
                <div className="space-y-2">
                    <Label>Email Address</Label>
                    <Input defaultValue={editingUser?.email} placeholder="e.g. admin.finance@rizqara.edu.bd" />
                </div>
                <div className="space-y-2">
                    <Label>Role Assignment</Label>
                    <Select defaultValue={editingUser?.role || 'admin_academic'}>
                        <SelectTrigger>
                            <SelectValue placeholder="Select Role" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="superadmin">Super Admin (Full Access)</SelectItem>
                            <SelectItem value="admin_academic">Academic Admin</SelectItem>
                            <SelectItem value="admin_finance">Finance Admin</SelectItem>
                            <SelectItem value="admin_registrar">Registrar Admin</SelectItem>
                            <SelectItem value="admin_dept">Department Admin</SelectItem>
                            <SelectItem value="instructor">Faculty / Instructor</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>
            <DialogFooter>
                <Button variant="outline" onClick={() => setOpenDialog(false)}>Cancel</Button>
                <Button className="bg-[#800000]" onClick={handleSave}>
                    {editingUser ? 'Update Permissions' : 'Create User'}
                </Button>
            </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
