import React from 'react';
import { db } from '../../services/mockData';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Users, Clock, MapPin, ArrowRight, BookOpen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Badge } from '../../components/ui/badge';

export function InstructorClasses() {
  const navigate = useNavigate();
  // In a real app, we would get the current user and filter by their name/ID
  // For demo, we assume "Dr. Sarah Karim"
  const sections = db.getSections().filter(s => s.instructorName === 'Dr. Sarah Karim');
  const courses = db.getCourses();

  const getCourseDetails = (courseId: string) => {
    return courses.find(c => c.id === courseId);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">My Classes</h1>
        <p className="text-muted-foreground">Manage your assigned sections for this semester.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {sections.map((section) => {
          const course = getCourseDetails(section.courseId);
          if (!course) return null;

          return (
            <Card key={section.id} className="flex flex-col h-full hover:shadow-lg transition-shadow border-t-4 border-t-[#800000]">
              <CardHeader className="pb-4">
                <div className="flex justify-between items-start mb-2">
                  <Badge variant="outline" className="text-[#800000] border-[#800000]/20 bg-[#800000]/5">
                    Section {section.sectionName}
                  </Badge>
                  <Badge className="bg-green-100 text-green-800 hover:bg-green-100 border-0">
                    Active
                  </Badge>
                </div>
                <CardTitle className="text-xl font-bold leading-tight">{course.title}</CardTitle>
                <CardDescription className="font-mono text-xs mt-1">{course.code}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 space-y-4 text-sm">
                <div className="flex items-center gap-3 text-gray-600">
                  <Clock className="h-4 w-4 text-[#800000]" />
                  <span>{section.schedule}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <MapPin className="h-4 w-4 text-[#800000]" />
                  <span>Room {section.room}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <Users className="h-4 w-4 text-[#800000]" />
                  <span>{section.seatsOccupied} / {section.seatsTotal} Students</span>
                </div>
              </CardContent>
              <CardFooter className="pt-4 border-t bg-gray-50/50 flex gap-2">
                <Button 
                    className="flex-1 bg-[#800000] hover:bg-[#600000]"
                    onClick={() => navigate('/instructor/attendance')}
                >
                    Attendance
                </Button>
                <Button 
                    variant="outline" 
                    className="flex-1"
                    onClick={() => navigate('/instructor/grading')}
                >
                    Grading
                </Button>
              </CardFooter>
            </Card>
          );
        })}

        {/* Empty State if no classes */}
        {sections.length === 0 && (
            <div className="col-span-full flex flex-col items-center justify-center py-12 text-center">
                <div className="bg-gray-100 p-4 rounded-full mb-4">
                    <BookOpen className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">No Classes Assigned</h3>
                <p className="text-muted-foreground max-w-sm mt-1">
                    You haven't been assigned any classes for this semester yet. Please contact the department coordinator.
                </p>
            </div>
        )}
      </div>
    </div>
  );
}
