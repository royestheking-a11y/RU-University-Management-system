import { db } from '../../services/mockData';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '../../components/ui/radio-group';
import { toast } from 'sonner';
import { Lock } from 'lucide-react';

export function TeachingEvaluation() {
  const user = db.getCurrentUser();
  const courses = db.getStudentCourses(user.id).filter(c => c.semester === 'Fall 2023');
  const allCourses = db.getCourses();

  const handleSubmit = (courseCode: string) => {
      toast.success(`Evaluation submitted for ${courseCode}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Teaching Evaluation</h1>
        <p className="text-muted-foreground">Provide anonymous feedback for your instructors. Your identity is protected.</p>
      </div>

      <div className="grid gap-6">
          {courses.map(sc => {
              const course = allCourses.find(c => c.id === sc.courseId);
              return (
                  <Card key={sc.id}>
                      <CardHeader className="bg-gray-50/50">
                          <CardTitle>{course?.code}: {course?.title}</CardTitle>
                          <CardDescription>Instructor: Dr. Sarah Karim (Mock)</CardDescription>
                      </CardHeader>
                      <CardContent className="pt-6 space-y-6">
                          <div className="space-y-3">
                              <Label>1. The instructor was well prepared for the class.</Label>
                              <RadioGroup defaultValue="5" className="flex gap-6">
                                  {[1, 2, 3, 4, 5].map(val => (
                                      <div key={val} className="flex items-center space-x-2">
                                          <RadioGroupItem value={val.toString()} id={`${sc.id}-q1-${val}`} />
                                          <Label htmlFor={`${sc.id}-q1-${val}`}>{val}</Label>
                                      </div>
                                  ))}
                              </RadioGroup>
                          </div>
                          
                          <div className="space-y-3">
                              <Label>2. The instructor explained complex concepts clearly.</Label>
                              <RadioGroup defaultValue="5" className="flex gap-6">
                                  {[1, 2, 3, 4, 5].map(val => (
                                      <div key={val} className="flex items-center space-x-2">
                                          <RadioGroupItem value={val.toString()} id={`${sc.id}-q2-${val}`} />
                                          <Label htmlFor={`${sc.id}-q2-${val}`}>{val}</Label>
                                      </div>
                                  ))}
                              </RadioGroup>
                          </div>

                          <div className="space-y-2">
                              <Label>Comments (Optional)</Label>
                              <Textarea placeholder="Share your thoughts..." />
                          </div>

                          <div className="flex justify-end">
                              <Button onClick={() => handleSubmit(course?.code || '')}>Submit Evaluation</Button>
                          </div>
                      </CardContent>
                  </Card>
              );
          })}
          
          {courses.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                  <Lock className="h-12 w-12 mx-auto mb-3 opacity-20" />
                  <p>Evaluation is currently closed or you have no registered courses.</p>
              </div>
          )}
      </div>
    </div>
  );
}
