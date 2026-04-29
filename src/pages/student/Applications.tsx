import { useState } from 'react';
import { db } from '../../services/mockData';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '../../components/ui/dialog';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { toast } from 'sonner';
import { FileText, Plus, Clock, CheckCircle, XCircle } from 'lucide-react';

export function Applications() {
  const user = db.getCurrentUser();
  const myApps = db.getStudentApplications(user.id);
  const appTypes = db.getApplicationTypes();
  const [isNewOpen, setIsNewOpen] = useState(false);
  const [selectedType, setSelectedType] = useState<string>('');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = () => {
      if(!selectedType || !subject) {
          toast.error("Please fill required fields");
          return;
      }
      db.submitApplication(user.id, selectedType, subject);
      toast.success("Application submitted successfully");
      setIsNewOpen(false);
      setSubject('');
      setDescription('');
      // Refresh
      window.location.reload();
  };

  const getStatusIcon = (status: string) => {
      switch(status) {
          case 'Approved': return <CheckCircle className="h-5 w-5 text-green-600" />;
          case 'Rejected': return <XCircle className="h-5 w-5 text-red-600" />;
          default: return <Clock className="h-5 w-5 text-yellow-600" />;
      }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-2">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">Online Applications</h1>
            <p className="text-muted-foreground">Request documents, waivers, and other administrative services.</p>
        </div>
        <Dialog open={isNewOpen} onOpenChange={setIsNewOpen}>
            <DialogTrigger asChild>
                <Button className="bg-maroon-800 hover:bg-maroon-900">
                    <Plus className="mr-2 h-4 w-4" /> New Application
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle>Create New Application</DialogTitle>
                    <DialogDescription>Submit a formal request to the university administration.</DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                        <Label>Application Type</Label>
                        <Select onValueChange={setSelectedType}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select type..." />
                            </SelectTrigger>
                            <SelectContent>
                                {appTypes.map(t => (
                                    <SelectItem key={t.id} value={t.type || t.title}>{t.title}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="grid gap-2">
                        <Label>Subject</Label>
                        <Input value={subject} onChange={e => setSubject(e.target.value)} placeholder="e.g., Transcript for Spring 2023" />
                    </div>
                    <div className="grid gap-2">
                        <Label>Description / Details</Label>
                        <Textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Provide any additional details..." />
                    </div>
                </div>
                <DialogFooter>
                    <Button onClick={handleSubmit}>Submit Application</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4">
          {myApps.length === 0 ? (
              <div className="text-center py-12 text-gray-500 border-2 border-dashed rounded-lg">
                  <FileText className="h-12 w-12 mx-auto mb-3 opacity-20" />
                  <p>No applications found. Create one to get started.</p>
              </div>
          ) : (
              myApps.map(app => (
                  <Card key={app.id}>
                      <CardContent className="p-6 flex items-center justify-between">
                          <div className="flex items-start gap-4">
                              <div className="mt-1 p-2 bg-gray-100 rounded-lg">
                                  <FileText className="h-6 w-6 text-gray-600" />
                              </div>
                              <div>
                                  <h4 className="font-bold text-gray-900 text-lg">{app.subject}</h4>
                                  <p className="text-sm text-gray-500 mb-1">{app.type}</p>
                                  <div className="flex items-center gap-2 text-xs text-gray-400">
                                      <span>ID: {app.id.substring(0,8)}</span>
                                      <span>•</span>
                                      <span>Submitted: {app.dateSubmitted}</span>
                                  </div>
                              </div>
                          </div>
                          <div className="flex flex-col items-end gap-2">
                              <Badge variant="outline" className={`flex items-center gap-1 pl-1 pr-3 py-1 ${
                                  app.status === 'Approved' ? 'bg-green-50 border-green-200 text-green-700' : 
                                  app.status === 'Rejected' ? 'bg-red-50 border-red-200 text-red-700' : 'bg-yellow-50 border-yellow-200 text-yellow-700'
                              }`}>
                                  {getStatusIcon(app.status)}
                                  {app.status}
                              </Badge>
                              {app.status === 'Pending' && (
                                  <span className="text-xs text-gray-400">Estimated: 3-5 working days</span>
                              )}
                          </div>
                      </CardContent>
                  </Card>
              ))
          )}
      </div>
    </div>
  );
}
