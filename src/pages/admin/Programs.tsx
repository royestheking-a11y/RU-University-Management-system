import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Badge } from '../../components/ui/badge';
import { Search, Plus, BookOpen, GraduationCap, Users, MoreHorizontal, FileText, Pencil, Trash2, Clock, Calendar } from 'lucide-react';
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../../components/ui/dialog';
import { Label } from '../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { ScrollArea } from '../../components/ui/scroll-area';

// --- MOCK DATA ---

const PROGRAMS = [
    { 
        id: "P-001", 
        code: "CSE", 
        name: "B.Sc. in Computer Science & Engineering", 
        degree: "Bachelor", 
        department: "Computer Science & Engineering",
        duration: "4 Years", 
        credits: 148, 
        status: "Active",
        students: 1250,
        coordinator: "Dr. Sarah Karim"
    },
    { 
        id: "P-002", 
        code: "EEE", 
        name: "B.Sc. in Electrical & Electronic Engineering", 
        degree: "Bachelor", 
        department: "Electrical & Electronic Engineering",
        duration: "4 Years", 
        credits: 152, 
        status: "Active",
        students: 850,
        coordinator: "Prof. Rahman"
    },
    { 
        id: "P-003", 
        code: "BBA", 
        name: "Bachelor of Business Administration", 
        degree: "Bachelor", 
        department: "Business Administration",
        duration: "4 Years", 
        credits: 136, 
        status: "Active",
        students: 1100,
        coordinator: "Dr. A. K. Azad"
    },
    { 
        id: "P-004", 
        code: "ENG", 
        name: "B.A. in English", 
        degree: "Bachelor", 
        department: "English",
        duration: "4 Years", 
        credits: 128, 
        status: "Active",
        students: 600,
        coordinator: "Ms. Ayesha"
    },
    { 
        id: "P-005", 
        code: "MCSE", 
        name: "M.Sc. in Computer Science & Engineering", 
        degree: "Master", 
        department: "Computer Science & Engineering",
        duration: "1.5 Years", 
        credits: 36, 
        status: "Active",
        students: 120,
        coordinator: "Dr. Sarah Karim"
    },
    { 
        id: "P-006", 
        code: "MBA", 
        name: "Master of Business Administration", 
        degree: "Master", 
        department: "Business Administration",
        duration: "2 Years", 
        credits: 60, 
        status: "Active",
        students: 350,
        coordinator: "Dr. A. K. Azad"
    }
];

export function Programs() {
  const [search, setSearch] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [editingProgram, setEditingProgram] = useState<any>(null);
  const [viewCurriculum, setViewCurriculum] = useState<any>(null);

  const filteredPrograms = PROGRAMS.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.code.toLowerCase().includes(search.toLowerCase()) ||
    p.department.toLowerCase().includes(search.toLowerCase())
  );

  const handleEdit = (program: any) => {
    setEditingProgram(program);
    setOpenDialog(true);
  };

  const handleAdd = () => {
    setEditingProgram(null);
    setOpenDialog(true);
  };

  const handleSave = () => {
    toast.success(editingProgram ? "Program updated successfully" : "New program created successfully");
    setOpenDialog(false);
  };

  const handleDelete = (id: string) => {
      toast.error("Program archived (Mock Action)");
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
       <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Academic Programs</h1>
        <p className="text-muted-foreground">Manage degree programs, curriculum structures, and accreditation details.</p>
      </div>

      {/* Stats Overview */}
      <div className="grid gap-4 md:grid-cols-4">
         <Card className="bg-indigo-50 border-indigo-100">
            <CardContent className="p-6">
               <div className="flex items-center gap-4">
                  <div className="p-3 bg-indigo-100 rounded-full text-indigo-700">
                     <BookOpen className="h-6 w-6" />
                  </div>
                  <div>
                     <p className="text-sm font-medium text-indigo-800">Total Programs</p>
                     <h2 className="text-2xl font-bold text-indigo-900">{PROGRAMS.length}</h2>
                  </div>
               </div>
            </CardContent>
         </Card>
         <Card className="bg-emerald-50 border-emerald-100">
            <CardContent className="p-6">
               <div className="flex items-center gap-4">
                  <div className="p-3 bg-emerald-100 rounded-full text-emerald-700">
                     <GraduationCap className="h-6 w-6" />
                  </div>
                  <div>
                     <p className="text-sm font-medium text-emerald-800">Active Degrees</p>
                     <h2 className="text-2xl font-bold text-emerald-900">2 Types</h2>
                  </div>
               </div>
            </CardContent>
         </Card>
         <Card className="bg-amber-50 border-amber-100">
            <CardContent className="p-6">
               <div className="flex items-center gap-4">
                  <div className="p-3 bg-amber-100 rounded-full text-amber-700">
                     <Users className="h-6 w-6" />
                  </div>
                  <div>
                     <p className="text-sm font-medium text-amber-800">Enrolled Students</p>
                     <h2 className="text-2xl font-bold text-amber-900">4,270</h2>
                  </div>
               </div>
            </CardContent>
         </Card>
         <Card className="bg-rose-50 border-rose-100">
             <CardContent className="p-6">
                 <div className="flex items-center gap-4">
                     <div className="p-3 bg-rose-100 rounded-full text-rose-700">
                         <Calendar className="h-6 w-6" />
                     </div>
                     <div>
                         <p className="text-sm font-medium text-rose-800">Curriculum Revision</p>
                         <h2 className="text-2xl font-bold text-rose-900">Spring 24</h2>
                     </div>
                 </div>
             </CardContent>
         </Card>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between gap-4">
          <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
              <Input 
                placeholder="Search programs..." 
                className="pl-9" 
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
          </div>
          <Button className="bg-[#800000] hover:bg-[#600000]" onClick={handleAdd}>
              <Plus className="mr-2 h-4 w-4" /> Add New Program
          </Button>
      </div>

      {/* Data Table */}
      <Card>
          <CardContent className="p-0">
              <Table>
                  <TableHeader>
                      <TableRow>
                          <TableHead>Code</TableHead>
                          <TableHead>Program Name</TableHead>
                          <TableHead>Department</TableHead>
                          <TableHead>Degree</TableHead>
                          <TableHead>Duration</TableHead>
                          <TableHead>Credits</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                  </TableHeader>
                  <TableBody>
                      {filteredPrograms.map(program => (
                          <TableRow key={program.id}>
                              <TableCell className="font-mono font-bold text-[#800000]">{program.code}</TableCell>
                              <TableCell className="font-medium">{program.name}</TableCell>
                              <TableCell className="text-gray-600">{program.department}</TableCell>
                              <TableCell>
                                  <Badge variant="outline" className={program.degree === 'Master' ? "border-purple-200 bg-purple-50 text-purple-700" : "border-blue-200 bg-blue-50 text-blue-700"}>
                                    {program.degree}
                                  </Badge>
                              </TableCell>
                              <TableCell>
                                  <div className="flex items-center gap-1 text-gray-500">
                                      <Clock className="h-3 w-3" /> {program.duration}
                                  </div>
                              </TableCell>
                              <TableCell className="font-medium">{program.credits}</TableCell>
                              <TableCell>
                                  <Badge className="bg-green-100 text-green-800 hover:bg-green-100 border-green-200">Active</Badge>
                              </TableCell>
                              <TableCell className="text-right">
                                  <div className="flex justify-end gap-2">
                                      <Button variant="ghost" size="icon" title="View Curriculum" onClick={() => setViewCurriculum(program)}>
                                          <FileText className="h-4 w-4 text-blue-600" />
                                      </Button>
                                      <Button variant="ghost" size="icon" title="Edit Program" onClick={() => handleEdit(program)}>
                                          <Pencil className="h-4 w-4 text-gray-600" />
                                      </Button>
                                      {/* <Button variant="ghost" size="icon" title="Archive" onClick={() => handleDelete(program.id)}>
                                          <Trash2 className="h-4 w-4 text-red-600" />
                                      </Button> */}
                                  </div>
                              </TableCell>
                          </TableRow>
                      ))}
                  </TableBody>
              </Table>
          </CardContent>
      </Card>

      {/* Edit/Add Dialog */}
      <Dialog open={openDialog} onOpenChange={setOpenDialog}>
        <DialogContent className="max-w-2xl">
            <DialogHeader>
                <DialogTitle>{editingProgram ? 'Edit Academic Program' : 'Create New Academic Program'}</DialogTitle>
                <DialogDescription>
                    Configure program details, credit requirements, and administrative ownership.
                </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4 grid-cols-2">
                <div className="col-span-2 space-y-2">
                    <Label>Program Name</Label>
                    <Input defaultValue={editingProgram?.name} placeholder="e.g. B.Sc. in Data Science" />
                </div>
                <div className="space-y-2">
                    <Label>Program Code</Label>
                    <Input defaultValue={editingProgram?.code} placeholder="e.g. BDS" />
                </div>
                <div className="space-y-2">
                    <Label>Department</Label>
                    <Select defaultValue={editingProgram?.department || 'CSE'}>
                        <SelectTrigger>
                            <SelectValue placeholder="Select Dept" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="CSE">Computer Science & Engineering</SelectItem>
                            <SelectItem value="EEE">Electrical & Electronic Engineering</SelectItem>
                            <SelectItem value="BBA">Business Administration</SelectItem>
                            <SelectItem value="ENG">English</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="space-y-2">
                    <Label>Degree Level</Label>
                    <Select defaultValue={editingProgram?.degree || 'Bachelor'}>
                        <SelectTrigger>
                            <SelectValue placeholder="Select Level" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Bachelor">Bachelor (Undergraduate)</SelectItem>
                            <SelectItem value="Master">Master (Graduate)</SelectItem>
                            <SelectItem value="Phd">Ph.D.</SelectItem>
                            <SelectItem value="Diploma">Diploma</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="space-y-2">
                    <Label>Total Credits</Label>
                    <Input type="number" defaultValue={editingProgram?.credits || 140} />
                </div>
                <div className="space-y-2">
                    <Label>Duration (Years)</Label>
                    <Input defaultValue={editingProgram?.duration || "4 Years"} />
                </div>
                <div className="space-y-2">
                    <Label>Program Coordinator</Label>
                    <Input defaultValue={editingProgram?.coordinator} placeholder="Faculty Name" />
                </div>
            </div>
            <DialogFooter>
                <Button variant="outline" onClick={() => setOpenDialog(false)}>Cancel</Button>
                <Button className="bg-[#800000]" onClick={handleSave}>
                    {editingProgram ? 'Update Program' : 'Create Program'}
                </Button>
            </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Curriculum Preview Dialog */}
      <Dialog open={!!viewCurriculum} onOpenChange={(open) => !open && setViewCurriculum(null)}>
        <DialogContent className="max-w-3xl h-[80vh] flex flex-col">
             <DialogHeader>
                <DialogTitle>Curriculum Structure: {viewCurriculum?.name}</DialogTitle>
                <DialogDescription>Breakdown of required courses and credit distribution.</DialogDescription>
             </DialogHeader>
             <ScrollArea className="flex-1 pr-4">
                 <div className="space-y-6">
                     {/* Mock Curriculum Data */}
                     <div>
                         <h3 className="text-sm font-bold bg-gray-100 p-2 rounded mb-2 flex justify-between">
                            <span>Level 1, Term 1</span>
                            <span className="text-gray-500 font-normal">13.5 Credits</span>
                         </h3>
                         <Table>
                             <TableHeader>
                                 <TableRow className="h-8">
                                     <TableHead className="h-8">Code</TableHead>
                                     <TableHead className="h-8">Course Title</TableHead>
                                     <TableHead className="h-8 text-right">Credits</TableHead>
                                 </TableRow>
                             </TableHeader>
                             <TableBody>
                                 <TableRow className="h-10">
                                     <TableCell className="font-medium">CSE101</TableCell>
                                     <TableCell>Introduction to Computer Systems</TableCell>
                                     <TableCell className="text-right">3.0</TableCell>
                                 </TableRow>
                                 <TableRow className="h-10">
                                     <TableCell className="font-medium">MAT101</TableCell>
                                     <TableCell>Differential and Integral Calculus</TableCell>
                                     <TableCell className="text-right">3.0</TableCell>
                                 </TableRow>
                                 <TableRow className="h-10">
                                     <TableCell className="font-medium">ENG101</TableCell>
                                     <TableCell>English Foundation</TableCell>
                                     <TableCell className="text-right">3.0</TableCell>
                                 </TableRow>
                                 <TableRow className="h-10">
                                     <TableCell className="font-medium">PHY101</TableCell>
                                     <TableCell>Physics I</TableCell>
                                     <TableCell className="text-right">3.0</TableCell>
                                 </TableRow>
                                 <TableRow className="h-10">
                                     <TableCell className="font-medium">PHY102</TableCell>
                                     <TableCell>Physics I Lab</TableCell>
                                     <TableCell className="text-right">1.5</TableCell>
                                 </TableRow>
                             </TableBody>
                         </Table>
                     </div>

                     <div>
                         <h3 className="text-sm font-bold bg-gray-100 p-2 rounded mb-2 flex justify-between">
                            <span>Level 1, Term 2</span>
                            <span className="text-gray-500 font-normal">15.0 Credits</span>
                         </h3>
                         <Table>
                             <TableBody>
                                 <TableRow className="h-10">
                                     <TableCell className="font-medium w-[100px]">CSE102</TableCell>
                                     <TableCell>Structured Programming</TableCell>
                                     <TableCell className="text-right">3.0</TableCell>
                                 </TableRow>
                                 <TableRow className="h-10">
                                     <TableCell className="font-medium">CSE103</TableCell>
                                     <TableCell>Structured Programming Lab</TableCell>
                                     <TableCell className="text-right">1.5</TableCell>
                                 </TableRow>
                                  <TableRow className="h-10">
                                     <TableCell className="font-medium">EEE101</TableCell>
                                     <TableCell>Electrical Circuits I</TableCell>
                                     <TableCell className="text-right">3.0</TableCell>
                                 </TableRow>
                             </TableBody>
                         </Table>
                     </div>
                 </div>
             </ScrollArea>
             <DialogFooter>
                 <Button className="w-full" variant="outline" onClick={() => setViewCurriculum(null)}>Close</Button>
             </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
