import { useState } from 'react';
import { db } from '../../services/mockData';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { toast } from 'sonner';
import { UploadCloud, FileText, Video, Trash2, Plus } from 'lucide-react';

export function CourseContent() {
  const sections = db.getSections().filter(s => s.instructorName === 'Dr. Sarah Karim');
  const [selectedSectionId, setSelectedSectionId] = useState<string>(sections[0]?.id || '');
  
  const [modules, setModules] = useState([
      { id: 1, title: 'Week 1: Introduction', resources: [
          { type: 'slide', name: 'Lecture 01.pdf', size: '2.4 MB' },
          { type: 'video', name: 'Intro Video.mp4', size: '450 MB' }
      ]},
      { id: 2, title: 'Week 2: Basic Syntax', resources: [] }
  ]);

  const handleUpload = () => {
      toast.success("File uploaded successfully");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Class Content Management</h1>
        <p className="text-muted-foreground">Upload and organize learning materials.</p>
      </div>

      <div className="flex items-center gap-4 bg-white p-4 rounded-lg border shadow-sm">
          <Label>Select Course:</Label>
          <Select value={selectedSectionId} onValueChange={setSelectedSectionId}>
              <SelectTrigger className="w-[300px]">
                  <SelectValue placeholder="Select Section" />
              </SelectTrigger>
              <SelectContent>
                  {sections.map(s => (
                      <SelectItem key={s.id} value={s.id}>{s.sectionName} - {db.getCourses().find(c=>c.id===s.courseId)?.code}</SelectItem>
                  ))}
              </SelectContent>
          </Select>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
          {/* Module List */}
          <div className="md:col-span-2 space-y-4">
              <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Learning Modules</h3>
                  <Button size="sm"><Plus className="mr-2 h-4 w-4" /> Add Module</Button>
              </div>

              {modules.map(module => (
                  <Card key={module.id}>
                      <CardHeader className="py-4 bg-gray-50/50 border-b flex flex-row items-center justify-between">
                          <CardTitle className="text-base font-medium">{module.title}</CardTitle>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0"><Trash2 className="h-4 w-4 text-gray-400" /></Button>
                      </CardHeader>
                      <CardContent className="py-4 space-y-3">
                          {module.resources.length === 0 ? (
                              <p className="text-sm text-gray-400 italic">No resources uploaded yet.</p>
                          ) : (
                              module.resources.map((res, idx) => (
                                  <div key={idx} className="flex items-center justify-between p-2 border rounded-md hover:bg-gray-50">
                                      <div className="flex items-center gap-3">
                                          {res.type === 'slide' ? <FileText className="h-5 w-5 text-blue-600" /> : <Video className="h-5 w-5 text-red-600" />}
                                          <div>
                                              <p className="text-sm font-medium text-gray-900">{res.name}</p>
                                              <p className="text-xs text-gray-500">{res.size}</p>
                                          </div>
                                      </div>
                                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0"><Trash2 className="h-4 w-4 text-red-400" /></Button>
                                  </div>
                              ))
                          )}
                          <div className="pt-2">
                              <Button variant="outline" size="sm" className="w-full border-dashed" onClick={handleUpload}>
                                  <UploadCloud className="mr-2 h-4 w-4" /> Upload Resource
                              </Button>
                          </div>
                      </CardContent>
                  </Card>
              ))}
          </div>

          {/* Quick Stats / Info */}
          <div className="space-y-4">
              <Card className="bg-blue-50 border-blue-100">
                  <CardContent className="p-4">
                      <h4 className="font-bold text-blue-900 mb-2">Storage Usage</h4>
                      <div className="flex items-end gap-2 mb-1">
                          <span className="text-2xl font-bold">1.2 GB</span>
                          <span className="text-sm text-blue-700 mb-1">/ 5 GB</span>
                      </div>
                      <div className="h-2 w-full bg-blue-200 rounded-full overflow-hidden">
                          <div className="h-full bg-blue-600 w-[24%]"></div>
                      </div>
                  </CardContent>
              </Card>

              <Card>
                  <CardHeader>
                      <CardTitle className="text-sm">Content Guidelines</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-gray-500 space-y-2">
                      <p>• Max file size: 500MB</p>
                      <p>• Supported formats: PDF, PPTX, MP4</p>
                      <p>• Copyrighted material policy applies.</p>
                  </CardContent>
              </Card>
          </div>
      </div>
    </div>
  );
}
