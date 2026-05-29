import { ChevronLeft, ChevronRight, Circle } from 'lucide-react';
import { useState } from 'react';

interface CalendarEvent {
  time: string;
  title: string;
  color: string;
}

export function CalendarWidget() {
  const [currentDate] = useState(new Date(2026, 4, 28));
  const [events] = useState<CalendarEvent[]>([
    { time: '09:00', title: 'Team Standup', color: '#6366f1' },
    { time: '10:30', title: 'Design Review', color: '#8b5cf6' },
    { time: '14:00', title: 'Client Meeting', color: '#ec4899' },
    { time: '16:00', title: 'Code Review', color: '#10b981' },
  ]);

  const getDaysInMonth = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const days = [];
    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    return days;
  };

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];
  const dayNames = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  return (
    <div className="bg-card border border-border rounded-lg p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg">
          {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
        </h2>
        <div className="flex gap-1">
          <button className="p-1 hover:bg-accent rounded transition-colors">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button className="p-1 hover:bg-accent rounded transition-colors">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2 mb-4">
        {dayNames.map((day, i) => (
          <div key={i} className="text-center text-xs text-muted-foreground font-mono">
            {day}
          </div>
        ))}
        {getDaysInMonth().map((day, i) => (
          <div
            key={i}
            className={`text-center text-sm py-1 rounded font-mono ${
              day === 28
                ? 'bg-primary text-primary-foreground'
                : day
                ? 'hover:bg-accent transition-colors cursor-pointer'
                : ''
            } ${!day ? 'text-transparent' : ''}`}
          >
            {day || '0'}
          </div>
        ))}
      </div>

      <div className="pt-4 border-t border-border">
        <h3 className="text-sm text-muted-foreground mb-3">Today's Schedule</h3>
        <div className="space-y-2.5">
          {events.map((event, i) => (
            <div key={i} className="flex items-center gap-3">
              <Circle
                className="w-2 h-2 flex-shrink-0"
                fill={event.color}
                stroke={event.color}
              />
              <span className="text-xs font-mono text-muted-foreground w-12">
                {event.time}
              </span>
              <span className="text-sm flex-1">{event.title}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
