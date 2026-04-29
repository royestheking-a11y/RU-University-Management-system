import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../../components/ui/card';
import { Badge } from '../../../components/ui/badge';
import { Button } from '../../../components/ui/button';
import { Trophy } from 'lucide-react';

export function Waivers() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Waivers & Scholarships</h1>
        <p className="text-muted-foreground">View your active waivers and apply for new scholarships.</p>
      </div>

      <Card>
          <CardHeader>
              <CardTitle>Active Waivers</CardTitle>
              <CardDescription>Currently applied financial aid.</CardDescription>
          </CardHeader>
          <CardContent>
              <div className="flex items-center justify-between p-4 border rounded-lg bg-green-50/50">
                   <div className="flex gap-4 items-center">
                       <div className="bg-green-100 p-2 rounded-full">
                           <Trophy className="h-6 w-6 text-green-700" />
                       </div>
                       <div>
                           <h4 className="font-bold text-gray-900">Merit Scholarship (Spring 2023)</h4>
                           <p className="text-sm text-gray-500">20% Tuition Waiver based on HSC Result</p>
                       </div>
                   </div>
                   <Badge className="bg-green-600">Active</Badge>
              </div>
              <div className="mt-4 flex justify-center">
                  <Button variant="outline">Apply for New Waiver</Button>
              </div>
          </CardContent>
      </Card>
    </div>
  );
}
