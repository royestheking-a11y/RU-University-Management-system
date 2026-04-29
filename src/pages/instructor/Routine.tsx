import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';

const DAYS = ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const TIMES = ['08:30', '10:00', '11:30', '01:00', '02:30', '04:00'];

const MOCK_ROUTINE = [
    { day: 'Sunday', time: '08:30', course: 'CSE201', room: 'LB-301', section: 'A' },
    { day: 'Sunday', time: '11:30', course: 'CSE401', room: 'LB-302', section: 'B' },
    { day: 'Tuesday', time: '08:30', course: 'CSE201', room: 'LB-301', section: 'A' },
    { day: 'Tuesday', time: '11:30', course: 'CSE401', room: 'LB-302', section: 'B' },
    { day: 'Wednesday', time: '01:00', course: 'Consultation', room: 'Office', section: '' },
];

export function InstructorRoutine() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Class Schedule</h1>
        <p className="text-muted-foreground">Weekly class routine and consultation hours.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
          {DAYS.map(day => (
              <Card key={day} className={`border-t-4 ${['Friday', 'Saturday'].includes(day) ? 'border-t-red-200 bg-red-50/50' : 'border-t-gray-200'}`}>
                  <CardHeader className="p-3 pb-2">
                      <CardTitle className="text-sm font-bold text-center text-gray-700">{day}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-2 space-y-2">
                      {MOCK_ROUTINE.filter(r => r.day === day).map((cls, i) => (
                          <div key={i} className="bg-white p-3 rounded border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                              <div className="flex justify-between items-start mb-1">
                                  <span className="font-bold text-[#800000] text-sm">{cls.course}</span>
                                  {cls.section && <Badge variant="outline" className="text-[10px] px-1 h-4">{cls.section}</Badge>}
                              </div>
                              <div className="text-xs text-gray-600 flex flex-col gap-0.5">
                                  <span>🕒 {cls.time}</span>
                                  <span>📍 {cls.room}</span>
                              </div>
                          </div>
                      ))}
                      {MOCK_ROUTINE.filter(r => r.day === day).length === 0 && (
                          <div className="text-center py-8 text-gray-300 text-xs">No Classes</div>
                      )}
                  </CardContent>
              </Card>
          ))}
      </div>
    </div>
  );
}
