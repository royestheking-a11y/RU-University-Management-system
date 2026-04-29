import React from 'react';
import { db } from '../../services/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Clock, Calendar } from 'lucide-react';

export function Schedule() {
  const user = db.getCurrentUser();
  const mySections = db.getStudentCourses(user.id)
    .filter(sc => sc.semester === 'Fall 2023')
    .map(sc => {
        const section = db.getSections().find(s => s.id === sc.sectionId);
        const course = db.getCourses().find(c => c.id === sc.courseId);
        return { ...section, courseCode: course?.code, courseTitle: course?.title };
    });

  // Mock schedule parser (Very basic for demo)
  // Assume "Sun-Tue 10:00-11:30" format
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const times = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'];

  const getEvent = (day: string, time: string) => {
      // This is a naive check, normally we'd parse time ranges properly
      return mySections.find(s => s.schedule?.includes(day) && s.schedule?.includes(time.substring(0,2)));
  };

  return (
    <div className="space-y-6 w-full max-w-[100vw] overflow-hidden px-1">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Class Schedule</h1>
        <p className="text-gray-500 flex items-center gap-2">
          <Calendar className="h-4 w-4 text-[#800000]" />
          Weekly class routine for Fall 2023.
        </p>
      </div>

      <Card>
          <CardHeader>
              <CardTitle className="text-[#800000]">Weekly Calendar</CardTitle>
          </CardHeader>
          <CardContent>
              <div className="overflow-x-auto pb-4">
                  <div className="min-w-[800px] grid grid-cols-8 border rounded-lg bg-gray-50">
                      {/* Header Row */}
                      <div className="p-4 border-b border-r bg-white font-bold text-center text-gray-500">Time</div>
                      {days.map(day => (
                          <div key={day} className="p-4 border-b bg-white font-bold text-center text-gray-900">{day}</div>
                      ))}

                      {/* Time Slots */}
                      {times.map(time => (
                          <React.Fragment key={time}>
                              <div className="p-4 border-b border-r bg-white text-xs font-medium text-gray-500 text-center sticky left-0">
                                  {time}
                              </div>
                              {days.map(day => {
                                  const event = getEvent(day, time);
                                  return (
                                      <div key={`${day}-${time}`} className="p-1 border-b border-r min-h-[80px] relative group bg-white">
                                          {event && (
                                              <div className="absolute inset-1 bg-[#800000]/10 border border-[#800000]/20 rounded p-2 shadow-sm cursor-pointer hover:bg-[#800000]/20 transition-colors">
                                                  <div className="text-xs font-bold text-[#800000]">{event.courseCode}</div>
                                                  <div className="text-[10px] text-[#800000]/80 truncate">{event.room}</div>
                                                  <div className="text-[10px] text-[#800000]/60 truncate">{event.instructorName}</div>
                                              </div>
                                          )}
                                      </div>
                                  );
                              })}
                          </React.Fragment>
                      ))}
                  </div>
              </div>
          </CardContent>
      </Card>

      <Card>
          <CardHeader>
              <CardTitle className="text-[#800000]">Upcoming Sessions</CardTitle>
          </CardHeader>
          <CardContent>
              <div className="space-y-4">
                  {mySections.map((section, idx) => (
                      <div key={idx} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border rounded-lg bg-white gap-4 sm:gap-0">
                          <div className="flex items-center gap-4">
                              <div className="h-12 w-12 bg-[#800000]/10 rounded-lg flex items-center justify-center font-bold text-[#800000]">
                                  {section.courseCode?.substring(0,3)}
                              </div>
                              <div>
                                  <h4 className="font-bold text-gray-900">{section.courseTitle}</h4>
                                  <div className="flex flex-wrap gap-2 text-sm text-gray-500 mt-1">
                                      <Badge variant="outline" className="text-xs border-[#800000]/20 text-[#800000]">{section.sectionName}</Badge>
                                      <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {section.schedule}</span>
                                      <span className="hidden sm:inline">•</span>
                                      <span>{section.room}</span>
                                  </div>
                              </div>
                          </div>
                          <Badge className="bg-green-600 hover:bg-green-700">Scheduled</Badge>
                      </div>
                  ))}
              </div>
          </CardContent>
      </Card>
    </div>
  );
}
