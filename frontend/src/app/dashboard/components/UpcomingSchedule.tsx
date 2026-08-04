import React from 'react';
import { Calendar, MapPin, Users, ChevronRight } from 'lucide-react';

interface ScheduleEvent {
  id: string;
  title: string;
  time: string;
  duration: string;
  location?: string;
  attendees?: number;
  color: string;
  colorBg: string;
  date: string;
}

const events: ScheduleEvent[] = [
  { id: 'evt-1', title: 'Team Standup', time: '5:00 PM', duration: '15m', attendees: 6, color: 'text-primary', colorBg: 'bg-primary', date: 'Today' },
  { id: 'evt-2', title: 'Product Review', time: '6:30 PM', duration: '1h', location: 'Conf Room B', attendees: 4, color: 'text-accent', colorBg: 'bg-accent', date: 'Today' },
  { id: 'evt-3', title: 'DSA Mock Interview', time: '9:00 AM', duration: '1.5h', location: 'Online', color: 'text-secondary', colorBg: 'bg-secondary', date: 'Tomorrow' },
  { id: 'evt-4', title: 'Design Sync', time: '11:00 AM', duration: '45m', attendees: 3, color: 'text-orange-500', colorBg: 'bg-orange-400', date: 'Tomorrow' },
  { id: 'evt-5', title: 'Sprint Planning', time: '2:00 PM', duration: '2h', attendees: 8, location: 'Main Hall', color: 'text-primary', colorBg: 'bg-primary', date: 'Jul 22' },
];

import { DashboardData } from "@/types/dashboard";
interface UpcomingScheduleProps {
  dashboard: DashboardData;
}
export default function UpcomingSchedule({
  dashboard,
}: UpcomingScheduleProps) {
  const grouped = events.reduce<Record<string, ScheduleEvent[]>>((acc, evt) => {
    if (!acc[evt.date]) acc[evt.date] = [];
    acc[evt.date].push(evt);
    return acc;
  }, {});
  return (
    <div className="card-elevated p-5 flex flex-col h-full">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base font-700 text-foreground">Upcoming Schedule</h3>
          <p className="text-xs text-muted-foreground mt-0.5">{events.length} events this week</p>
        </div>
        <Calendar size={18} className="text-muted-foreground" />
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto scrollbar-thin">
        {Object.entries(grouped).map(([date, dateEvents]) => (
          <div key={`sched-date-${date}`}>
            <p className="text-xs font-700 text-muted-foreground uppercase tracking-wider mb-2">{date}</p>
            <div className="space-y-2">
              {dateEvents.map(evt => (
                <div key={evt.id} className="flex items-start gap-3 p-3 rounded-xl hover:bg-muted/50 transition-colors cursor-pointer group">
                  <div className={`w-1 h-full min-h-[40px] rounded-full ${evt.colorBg} opacity-70 flex-shrink-0`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-600 text-foreground truncate">{evt.title}</p>
                    <div className="flex items-center flex-wrap gap-2 mt-1">
                      <span className="text-xs text-muted-foreground">{evt.time} · {evt.duration}</span>
                      {evt.location && (
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <MapPin size={10} />
                          <span>{evt.location}</span>
                        </div>
                      )}
                      {evt.attendees && (
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Users size={10} />
                          <span>{evt.attendees}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <ChevronRight size={14} className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 mt-0.5" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 pt-3 border-t border-border">
        <button className="w-full text-xs font-600 text-primary hover:text-primary/80 transition-colors text-center">
          View full calendar →
        </button>
      </div>
    </div>
  );
}