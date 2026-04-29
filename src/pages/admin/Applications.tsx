import { useState, useEffect } from 'react';
import { db, Application, User } from '../../services/mockData';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Badge } from '../../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { Search, CheckCircle, XCircle, Clock, FileText, Printer, Eye, Download, ArrowLeft } from 'lucide-react';
import { Input } from '../../components/ui/input';
import { useAuth } from '../../contexts/AuthContext';
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '../../components/ui/dialog';
import { Label } from '../../components/ui/label';

interface ApplicationsManagementProps {
    defaultTab?: string;
}

export function ApplicationsManagement({ defaultTab = 'all' }: ApplicationsManagementProps) {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [applications, setApplications] = useState(db.getStudentApplications('user-1')); 
  
  // Refetch logic would go here in real app
  useEffect(() => {
     // Simulate fetching all applications for admins (mock only has user-1)
     // in a real app, db.getAllApplications() would be called
     setApplications(db.getStudentApplications('user-1'));
  }, []);

  const enrichedApps = applications.map(app => {
      const student = db.getUsers().find(u => u.id === app.studentId);
      return { ...app, studentName: student?.name || 'Unknown', studentProgram: student?.program, studentIdNum: student?.studentId };
  });

  // Filter based on props (specialized views for Registrar)
  const isSpecializedView = ['certificates', 'transcripts', 'migration'].includes(defaultTab);
  
  let viewTitle = "Application Processing Center";
  let viewDesc = "Manage student requests across Academic, Finance, and Registrar workflows.";

  if (defaultTab === 'certificates') {
      viewTitle = "Certificate Management";
      viewDesc = "Process and issue Provisional, Original, and Character certificates.";
  } else if (defaultTab === 'transcripts') {
      viewTitle = "Transcript Requests";
      viewDesc = "Verify academic records and issue official transcripts.";
  } else if (defaultTab === 'migration') {
      viewTitle = "Migration & Transfer";
      viewDesc = "Manage university transfer requests and migration certificates.";
  }

  const filteredApps = enrichedApps.filter(app => {
      const matchesSearch = 
        app.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (app.studentIdNum && app.studentIdNum.includes(searchTerm)) ||
        app.type.toLowerCase().includes(searchTerm.toLowerCase());

      if (!matchesSearch) return false;

      if (defaultTab === 'certificates') return app.type === 'Certificate';
      if (defaultTab === 'transcripts') return app.type === 'Transcript';
      if (defaultTab === 'migration') return app.type === 'Migration';
      
      return true;
  });

  // Role-based logic for the "General" view
  const isSuper = user.role === 'superadmin';
  const isAcademic = user.role === 'admin_academic' || isSuper;
  const isFinance = user.role === 'admin_finance' || isSuper;
  const isRegistrar = user.role === 'admin_registrar' || isSuper;

  // Buckets
  const academicApps = filteredApps.filter(a => a.stage === 'academic_review');
  const financeApps = filteredApps.filter(a => a.stage === 'finance_clearance');
  const registrarApps = filteredApps.filter(a => a.stage === 'registrar_review');
  const completedApps = filteredApps.filter(a => a.stage === 'completed');

  const updateApplicationStatus = (id: string, newStage: string, newStatus: string) => {
      const updatedApps = applications.map(app => {
          if (app.id === id) {
              return { ...app, stage: newStage, status: newStatus };
          }
          return app;
      });
      setApplications(updatedApps as any);
      
      // Mock DB update
      const dbApps = db.getStudentApplications('user-1');
      const target = dbApps.find(a => a.id === id);
      if (target) {
          target.stage = newStage as any;
          target.status = newStatus as any;
      }
  };

  const handleAction = (id: string, actionType: 'approve' | 'reject' | 'issue', currentStage: string) => {
      if (actionType === 'reject') {
          updateApplicationStatus(id, 'completed', 'Rejected');
          toast.error('Application rejected.');
          return;
      }

      // APPROVE / ISSUE LOGIC
      let nextStage = 'completed';
      let nextStatus = 'Approved';
      let message = 'Action completed successfully.';

      // Determine next stage based on current stage and type
      // (Simplified Workflow Logic)
      if (currentStage === 'academic_review') {
          nextStage = 'finance_clearance';
          nextStatus = 'Processing';
          message = 'Academic Review Passed. Sent to Finance.';
      } else if (currentStage === 'finance_clearance') {
          // If it's a certificate/transcript, it goes to Registrar next
          const app = applications.find(a => a.id === id);
          if (app && (app.type === 'Certificate' || app.type === 'Transcript' || app.type === 'Migration')) {
              nextStage = 'registrar_review';
              nextStatus = 'Processing';
              message = 'Finance Cleared. Sent to Registrar for issuance.';
          } else {
              nextStage = 'completed';
              nextStatus = 'Approved';
              message = 'Finance Cleared. Application Approved.';
          }
      } else if (currentStage === 'registrar_review') {
          nextStage = 'completed';
          nextStatus = 'Issued'; // Special status for documents
          message = 'Document Issued & Ready for Collection.';
      }

      updateApplicationStatus(id, nextStage, nextStatus);
      toast.success(message);
  };

  // If specialized view, we don't use tabs, we just show the table
  // If general view, we show role-based tabs

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">{viewTitle}</h1>
        <p className="text-gray-500 mt-1">{viewDesc}</p>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
            <Input 
              placeholder="Search by student ID, name..." 
              className="pl-9"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
        </div>
      </div>

      {isSpecializedView ? (
          <Card>
              <CardContent className="p-0">
                  <ApplicationsTable 
                      data={filteredApps} 
                      showActions={true} 
                      onAction={handleAction}
                      role="registrar" // Specialized views are essentially Registrar views
                      specializedType={defaultTab}
                  />
              </CardContent>
          </Card>
      ) : (
          <Tabs defaultValue={isAcademic ? 'academic' : isFinance ? 'finance' : 'registrar'} className="space-y-4">
            <TabsList>
                {(isAcademic || isSuper) && <TabsTrigger value="academic">Academic Review <Badge className="ml-2 bg-blue-100 text-blue-800">{academicApps.length}</Badge></TabsTrigger>}
                {(isFinance || isSuper) && <TabsTrigger value="finance">Finance Clearance <Badge className="ml-2 bg-purple-100 text-purple-800">{financeApps.length}</Badge></TabsTrigger>}
                {(isRegistrar || isSuper) && <TabsTrigger value="registrar">Registrar Desk <Badge className="ml-2 bg-cyan-100 text-cyan-800">{registrarApps.length}</Badge></TabsTrigger>}
                <TabsTrigger value="archive">History</TabsTrigger>
            </TabsList>

            <TabsContent value="academic">
                <Card>
                    <CardHeader>
                        <CardTitle>Academic Review Queue</CardTitle>
                        <CardDescription>Pending course drops, readmissions, and academic requests.</CardDescription>
                    </CardHeader>
                    <CardContent className="p-0">
                        <ApplicationsTable data={academicApps} showActions={true} onAction={handleAction} role="academic" />
                    </CardContent>
                </Card>
            </TabsContent>

            <TabsContent value="finance">
                <Card>
                    <CardHeader>
                        <CardTitle>Finance Clearance Queue</CardTitle>
                        <CardDescription>Pending payment verifications and dues clearance.</CardDescription>
                    </CardHeader>
                    <CardContent className="p-0">
                        <ApplicationsTable data={financeApps} showActions={true} onAction={handleAction} role="finance" />
                    </CardContent>
                </Card>
            </TabsContent>

            <TabsContent value="registrar">
                <Card>
                    <CardHeader>
                        <CardTitle>Registrar Issuance Queue</CardTitle>
                        <CardDescription>Ready for final document issuance.</CardDescription>
                    </CardHeader>
                    <CardContent className="p-0">
                        <ApplicationsTable data={registrarApps} showActions={true} onAction={handleAction} role="registrar" />
                    </CardContent>
                </Card>
            </TabsContent>

            <TabsContent value="archive">
                 <Card>
                    <CardHeader>
                        <CardTitle>Application History</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                        <ApplicationsTable data={completedApps} showActions={false} onAction={handleAction} role="archive" />
                    </CardContent>
                </Card>
            </TabsContent>
          </Tabs>
      )}
    </div>
  );
}

function ApplicationsTable({ data, showActions, onAction, role, specializedType }: any) {
    if (data.length === 0) {
        return <div className="text-center py-12 text-gray-500">No applications found in this queue.</div>
    }

    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>App ID</TableHead>
                    <TableHead>Student Details</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Subject</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {data.map((app: any) => (
                    <TableRow key={app.id}>
                        <TableCell className="font-mono text-xs text-gray-500">{app.id}</TableCell>
                        <TableCell>
                            <div className="font-medium">{app.studentName}</div>
                            <div className="text-xs text-gray-500">{app.studentIdNum} • {app.studentProgram}</div>
                        </TableCell>
                        <TableCell>
                            <Badge variant="outline" className="whitespace-nowrap">{app.type}</Badge>
                        </TableCell>
                        <TableCell className="max-w-[200px] truncate" title={app.subject}>
                            {app.subject}
                        </TableCell>
                        <TableCell className="text-sm text-gray-500">{app.dateSubmitted}</TableCell>
                        <TableCell>
                            <StatusBadge stage={app.stage} status={app.status} />
                        </TableCell>
                        <TableCell className="text-right">
                            {showActions && app.status !== 'Approved' && app.status !== 'Rejected' && app.status !== 'Issued' ? (
                                <div className="flex justify-end gap-2">
                                     <Button size="sm" variant="outline" className="text-red-600 hover:bg-red-50 h-8" onClick={() => onAction(app.id, 'reject', app.stage)}>
                                        Reject
                                    </Button>
                                    
                                    {/* Registrar Specific Actions */}
                                    {role === 'registrar' ? (
                                        <Dialog>
                                            <DialogTrigger asChild>
                                                <Button size="sm" className="bg-[#800000] hover:bg-[#600000] h-8">
                                                    {specializedType === 'transcripts' ? <Printer className="mr-2 h-3 w-3" /> : <FileText className="mr-2 h-3 w-3" />}
                                                    {specializedType === 'transcripts' ? 'Print & Issue' : 'Issue Doc'}
                                                </Button>
                                            </DialogTrigger>
                                            <DialogContent>
                                                <DialogHeader>
                                                    <DialogTitle>Issue {app.type}</DialogTitle>
                                                    <DialogDescription>
                                                        Review details before generating the final document for <b>{app.studentName}</b>.
                                                    </DialogDescription>
                                                </DialogHeader>
                                                <div className="space-y-4 py-4">
                                                    <div className="bg-gray-50 p-4 rounded-md text-sm space-y-2">
                                                        <div className="flex justify-between"><span>Clearance Status:</span> <span className="text-green-600 font-bold">Verified</span></div>
                                                        <div className="flex justify-between"><span>Finance Dues:</span> <span className="text-green-600 font-bold">Cleared</span></div>
                                                        <div className="flex justify-between"><span>CGPA:</span> <span className="font-mono">3.75</span></div>
                                                    </div>
                                                    <div className="space-y-2">
                                                        <Label>Remarks (Optional)</Label>
                                                        <Input placeholder="e.g. Serial No. 2024-XXXX" />
                                                    </div>
                                                </div>
                                                <DialogFooter>
                                                    <Button variant="outline">Cancel</Button>
                                                    <Button onClick={() => onAction(app.id, 'issue', app.stage)} className="bg-green-600 hover:bg-green-700">
                                                        <CheckCircle className="mr-2 h-4 w-4" /> Confirm Issuance
                                                    </Button>
                                                </DialogFooter>
                                            </DialogContent>
                                        </Dialog>
                                    ) : (
                                        <Button size="sm" className="bg-green-600 hover:bg-green-700 h-8" onClick={() => onAction(app.id, 'approve', app.stage)}>
                                            Approve
                                        </Button>
                                    )}
                                </div>
                            ) : (
                                <div className="flex justify-end">
                                    <Button variant="ghost" size="sm"><Eye className="h-4 w-4 text-gray-500" /></Button>
                                </div>
                            )}
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}

function StatusBadge({ stage, status }: any) {
    if (status === 'Issued') return <Badge className="bg-green-100 text-green-800 border-green-200">Issued</Badge>;
    if (status === 'Approved' && stage === 'completed') return <Badge className="bg-green-100 text-green-800 border-green-200">Completed</Badge>;
    if (status === 'Rejected') return <Badge className="bg-red-100 text-red-800 border-red-200">Rejected</Badge>;

    switch (stage) {
        case 'academic_review': return <Badge className="bg-blue-100 text-blue-800 border-blue-200">Academic Review</Badge>;
        case 'finance_clearance': return <Badge className="bg-purple-100 text-purple-800 border-purple-200">Finance Check</Badge>;
        case 'registrar_review': return <Badge className="bg-cyan-100 text-cyan-800 border-cyan-200">Ready to Issue</Badge>;
        default: return <Badge variant="secondary">Pending</Badge>;
    }
}
