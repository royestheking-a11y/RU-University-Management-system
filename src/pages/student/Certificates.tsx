import { db } from '../../services/mockData';
import { Card, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Download, Award, ShieldCheck } from 'lucide-react';

export function Certificates() {
  const user = db.getCurrentUser();
  
  // Mock certificates
  const certificates = [
      { id: 1, title: 'Dean\'s List Award', date: 'Spring 2023', type: 'Honor' },
      { id: 2, title: 'Introduction to Computer Science', date: 'Spring 2023', type: 'Course Completion' },
      { id: 3, title: 'Structured Programming', date: 'Summer 2023', type: 'Course Completion' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">My Certificates</h1>
        <p className="text-muted-foreground">Download verified digital certificates.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certificates.map(cert => (
              <Card key={cert.id} className="relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                      <Award className="h-32 w-32" />
                  </div>
                  <CardContent className="p-6 flex flex-col justify-between h-[200px]">
                      <div>
                          <div className="flex items-center gap-2 mb-4">
                              <ShieldCheck className="h-5 w-5 text-green-600" />
                              <span className="text-xs font-bold text-green-700 uppercase tracking-wider">Verified</span>
                          </div>
                          <h3 className="text-xl font-bold text-gray-900 leading-tight mb-2">{cert.title}</h3>
                          <p className="text-sm text-gray-500">{cert.type} • {cert.date}</p>
                      </div>
                      <Button variant="outline" className="w-full mt-4 group-hover:bg-maroon-50 group-hover:text-maroon-900 group-hover:border-maroon-200">
                          <Download className="mr-2 h-4 w-4" /> Download PDF
                      </Button>
                  </CardContent>
              </Card>
          ))}
      </div>
    </div>
  );
}
