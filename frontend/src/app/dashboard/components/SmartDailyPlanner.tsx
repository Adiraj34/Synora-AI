import React from 'react';
import { Brain, CheckCircle2, Circle, Clock } from 'lucide-react';

interface PlanItem {
  id: string;
  time: string;
  title: string;
  type: 'task' | 'habit' | 'break' | 'learning';
  status: 'done' | 'active' | 'upcoming';
  duration: string;
  tag: string;
  tagColor: string;
}

const planItems: PlanItem[] = [
  { id: 'plan-1', time: '9:00', title: 'Morning Meditation', type: 'habit', status: 'done', duration: '15m', tag: 'Habit', tagColor: 'text-accent bg-accent/10' },
  { id: 'plan-2', time: '9:30', title: 'Review Q3 Roadmap', type: 'task', status: 'done', duration: '45m', tag: 'Work', tagColor: 'text-primary bg-primary/10' },
  { id: 'plan-3', time: '11:00', title: 'System Design Study', type: 'learning', status: 'done', duration: '1h', tag: 'Learning', tagColor: 'text-secondary bg-secondary/10' },
  { id: 'plan-4', time: '2:00', title: 'API Integration Review', type: 'task', status: 'active', duration: '1.5h', tag: 'Work', tagColor: 'text-primary bg-primary/10' },
  { id: 'plan-5', time: '4:00', title: 'Daily Exercise', type: 'habit', status: 'upcoming', duration: '45m', tag: 'Habit', tagColor: 'text-orange-500 bg-orange-50' },
  { id: 'plan-6', time: '5:30', title: 'DSA Practice Session', type: 'learning', status: 'upcoming', duration: '1h', tag: 'Learning', tagColor: 'text-secondary bg-secondary/10' },
  { id: 'plan-7', time: '7:00', title: 'Evening Reading', type: 'habit', status: 'upcoming', duration: '30m', tag: 'Habit', tagColor: 'text-accent bg-accent/10' },
];

export default function SmartDailyPlan() {
  return (
    <div className="card-elevated p-5 flex flex-col h-full">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-accent to-primary flex items-center justify-center">
          <Brain size={14} className="text-white" />
        </div>
        <div>
          <h3 className="text-base font-700 text-foreground">Smart Daily Plan</h3>
          <p className="text-xs text-muted-foreground">AI-optimized for today</p>
        </div>
      </div>

      <div className="flex-1 space-y-1 relative">
        {/* Timeline line */}
        <div className="absolute left-[22px] top-2 bottom-2 w-px bg-border" />

        {planItems.map(item => (
          <div key={item.id} className={`flex items-start gap-3 py-2 px-2 rounded-xl transition-colors ${
            item.status === 'active' ? 'bg-primary/5 border border-primary/15' : 'hover:bg-muted/50'
          }`}>
            {/* Status icon */}
            <div className="relative z-10 flex-shrink-0 mt-0.5">
              {item.status === 'done' ? (
                <CheckCircle2 size={18} className="text-green-500" />
              ) : item.status === 'active' ? (
                <div className="w-[18px] h-[18px] rounded-full border-2 border-primary flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                </div>
              ) : (
                <Circle size={18} className="text-muted-foreground/40" />
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <p className={`text-sm font-600 ${
                  item.status === 'done' ? 'text-muted-foreground line-through' :
                  item.status === 'active' ? 'text-primary' : 'text-foreground'
                }`}>
                  {item.title}
                </p>
                <span className={`text-[10px] font-700 px-1.5 py-0.5 rounded-full ${item.tagColor}`}>
                  {item.tag}
                </span>
              </div>
              <div className="flex items-center gap-2 mt-0.5">
                <Clock size={10} className="text-muted-foreground" />
                <span className="text-xs text-muted-foreground">{item.time} · {item.duration}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 pt-3 border-t border-border">
        <button className="w-full text-xs font-600 text-primary hover:text-primary/80 transition-colors text-center">
          Regenerate plan with AI →
        </button>
      </div>
    </div>
  );
}