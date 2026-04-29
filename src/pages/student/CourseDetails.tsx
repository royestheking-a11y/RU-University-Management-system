import { useState } from 'react';
import { db } from '../../services/mockData';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Progress } from '../../components/ui/progress';
import { FileText, CheckCircle, Clock, AlertCircle, PlayCircle } from 'lucide-react';
import { useParams } from 'react-router-dom';

export function CourseDetails() {
  // In a real app we'd use useParams() to get course ID, but for demo we'll mock one
  const courseCode = "CSE201"; 
  const courseTitle = "Data Structures";
  const progress = 65;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">{courseCode}: {courseTitle}</h1>
            <Badge variant="outline" className="text-lg py-1">Section A</Badge>
        </div>
        <p className="text-muted-foreground">Instructor: Dr. Sarah Karim</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
          <Card className="md:col-span-2">
              <CardContent className="p-6">
                 <div className="flex items-center justify-between mb-2">
                     <span className="font-semibold">Course Progress</span>
                     <span className="text-sm text-gray-500">{progress}% Completed</span>
                 </div>
                 <Progress value={progress} className="h-2" />
              </CardContent>
          </Card>
          <Card className="bg-blue-50 border-blue-100">
              <CardContent className="p-6 flex items-center justify-between">
                  <div>
                      <div className="text-2xl font-bold text-blue-900">A-</div>
                      <div className="text-xs text-blue-700">Current Forecast</div>
                  </div>
                  <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="h-6 w-6 text-blue-700" />
                  </div>
              </CardContent>
          </Card>
      </div>

      <Tabs defaultValue="content" className="space-y-4">
          <TabsList>
              <TabsTrigger value="content">Class Content</TabsTrigger>
              <TabsTrigger value="assignments">Assignments</TabsTrigger>
              <TabsTrigger value="quizzes">Quizzes</TabsTrigger>
              <TabsTrigger value="resources">Resources</TabsTrigger>
          </TabsList>

          <TabsContent value="content" className="space-y-4">
              {[1, 2, 3].map((week) => (
                  <Card key={week}>
                      <CardHeader>
                          <CardTitle className="text-lg">Week {week}: Introduction to Trees</CardTitle>
                          <CardDescription>Published on Oct {week * 7}, 2023</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-2">
                          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer">
                              <div className="flex items-center gap-3">
                                  <PlayCircle className="h-5 w-5 text-red-600" />
                                  <span className="font-medium text-sm">Lecture Video: Binary Trees</span>
                              </div>
                              <span className="text-xs text-gray-400">45 mins</span>
                          </div>
                          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer">
                              <div className="flex items-center gap-3">
                                  <FileText className="h-5 w-5 text-blue-600" />
                                  <span className="font-medium text-sm">Slide Deck: Traversal Algorithms</span>
                              </div>
                              <span className="text-xs text-gray-400">PDF</span>
                          </div>
                      </CardContent>
                  </Card>
              ))}
          </TabsContent>

          <TabsContent value="assignments" className="space-y-4">
              <Card>
                  <CardHeader>
                      <CardTitle>Assignment 1: BST Implementation</CardTitle>
                      <CardDescription>Due Date: Oct 15, 2023</CardDescription>
                  </CardHeader>
                  <CardContent>
                      <div className="flex items-center justify-between">
                          <div className="space-y-1">
                              <Badge className="bg-green-600">Submitted</Badge>
                              <p className="text-sm text-gray-500 mt-2">Score: 18/20</p>
                          </div>
                          <Button variant="outline" disabled>View Submission</Button>
                      </div>
                  </CardContent>
              </Card>
              <Card className="border-l-4 border-l-orange-500">
                  <CardHeader>
                      <CardTitle>Assignment 2: AVL Trees</CardTitle>
                      <CardDescription>Due Date: Nov 01, 2023</CardDescription>
                  </CardHeader>
                  <CardContent>
                      <div className="flex items-center justify-between">
                          <div className="space-y-1">
                              <Badge variant="outline" className="text-orange-600 border-orange-200 bg-orange-50">Pending</Badge>
                              <div className="flex items-center gap-1 text-sm text-orange-700 mt-2">
                                  <Clock className="h-4 w-4" />
                                  <span>3 days remaining</span>
                              </div>
                          </div>
                          <Button>Upload Solution</Button>
                      </div>
                  </CardContent>
              </Card>
          </TabsContent>

          <TabsContent value="quizzes">
              <Card>
                  <CardContent className="pt-6">
                      <div className="text-center py-8 text-gray-500">
                          <AlertCircle className="h-10 w-10 mx-auto mb-2 opacity-20" />
                          <p>No active quizzes at the moment.</p>
                      </div>
                  </CardContent>
              </Card>
          </TabsContent>
      </Tabs>
    </div>
  );
}
