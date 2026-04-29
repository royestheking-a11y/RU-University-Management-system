import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Textarea } from '../../components/ui/textarea';
import { Badge } from '../../components/ui/badge';
import { Bell, Plus, Trash2, Calendar } from 'lucide-react';
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../../components/ui/dialog';
import { Label } from '../../components/ui/label';

export function Notices() {
  const [notices, setNotices] = useState([
      { id: 1, title: 'Final Exam Schedule Spring 2024', date: '2024-04-15', dept: 'All', priority: 'High' },
      { id: 2, title: 'CSE Project Defense', date: '2024-04-20', dept: 'CSE', priority: 'Normal' },
      { id: 3, title: 'Lab Maintenance Notice', date: '2024-04-22', dept: 'EEE', priority: 'Low' },
  ]);
  const [openDialog, setOpenDialog] = useState(false);

  const handleDelete = (id: number) => {
      setNotices(notices.filter(n => n.id !== id));
      toast.success('Notice deleted');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
           <h1 className="text-3xl font-bold tracking-tight text-gray-900">Notice Board</h1>
           <p className="text-gray-500 mt-1">Manage departmental announcements and alerts.</p>
        </div>
        <Button className="bg-[#800000] hover:bg-[#600000]" onClick={() => setOpenDialog(true)}>
            <Plus className="mr-2 h-4 w-4" /> Create Notice
        </Button>
      </div>

      <div className="grid gap-4">
          {notices.map(notice => (
              <Card key={notice.id} className="hover:border-gray-300 transition-colors">
                  <CardContent className="p-4 flex items-center justify-between">
                      <div className="flex items-start gap-4">
                          <div className={`p-2 rounded-lg ${notice.priority === 'High' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}`}>
                              <Bell className="h-5 w-5" />
                          </div>
                          <div>
                              <h3 className="font-semibold text-lg">{notice.title}</h3>
                              <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                                  <Calendar className="h-3 w-3" />
                                  <span>{notice.date}</span>
                                  <span className="text-gray-300">|</span>
                                  <Badge variant="outline" className="text-xs">{notice.dept}</Badge>
                              </div>
                          </div>
                      </div>
                      <Button variant="ghost" size="icon" onClick={() => handleDelete(notice.id)} className="text-gray-400 hover:text-red-600">
                          <Trash2 className="h-4 w-4" />
                      </Button>
                  </CardContent>
              </Card>
          ))}
      </div>

      <Dialog open={openDialog} onOpenChange={setOpenDialog}>
        <DialogContent>
            <DialogHeader>
                <DialogTitle>Post New Notice</DialogTitle>
                <DialogDescription>This notice will be visible to all students/faculty of the selected department.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
                <div className="space-y-2">
                    <Label>Title</Label>
                    <Input placeholder="e.g., Class Cancellation" />
                </div>
                <div className="space-y-2">
                    <Label>Content</Label>
                    <Textarea placeholder="Details of the announcement..." />
                </div>
                <div className="space-y-2">
                    <Label>Department</Label>
                    <Input placeholder="CSE" defaultValue="All" />
                </div>
            </div>
            <DialogFooter>
                <Button variant="outline" onClick={() => setOpenDialog(false)}>Cancel</Button>
                <Button className="bg-[#800000]" onClick={() => {
                    toast.success("Notice published successfully");
                    setOpenDialog(false);
                }}>Publish</Button>
            </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
