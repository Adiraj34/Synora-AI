import React from 'react';
import { CheckSquare, Clock, AlertTriangle, TrendingUp } from 'lucide-react';
import { Task } from './TaskManagementContent';
import Icon from '@/components/ui/AppIcon';


interface TaskStatsRowProps {
  tasks: Task[];
}

export default function TaskStatsRow({ tasks }: TaskStatsRowProps) {
  const completed = tasks.filter(t => t.status === 'completed').length;
  const inProgress = tasks.filter(t => t.status === 'inprogress').length;
  const blocked = tasks.filter(t => t.status === 'blocked').length;
  const critical = tasks.filter(t => t.priority === 'critical' && t.status !== 'completed').length;
  const completionRate = tasks.length > 0 ? Math.round((completed / tasks.length) * 100) : 0;

  const stats = [
    { id: 'tstat-completed', label: 'Completed', value: `${completed}/${tasks.length}`, icon: CheckSquare, color: 'text-green-600', bg: 'bg-green-50', bar: completionRate, barColor: 'bg-green-500' },
    { id: 'tstat-inprogress', label: 'In Progress', value: String(inProgress), icon: Clock, color: 'text-primary', bg: 'bg-primary/10', bar: Math.round((inProgress / tasks.length) * 100), barColor: 'bg-primary' },
    { id: 'tstat-blocked', label: 'Blocked', value: String(blocked), icon: AlertTriangle, color: 'text-red-500', bg: 'bg-red-50', bar: Math.round((blocked / tasks.length) * 100), barColor: 'bg-red-500' },
    { id: 'tstat-critical', label: 'Critical Open', value: String(critical), icon: TrendingUp, color: 'text-orange-500', bg: 'bg-orange-50', bar: Math.round((critical / tasks.length) * 100), barColor: 'bg-orange-500' },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {stats.map(s => {
        const Icon = s.icon;
        return (
          <div key={s.id} className="card-elevated p-4">
            <div className="flex items-center justify-between mb-2">
              <div className={`w-8 h-8 rounded-lg ${s.bg} flex items-center justify-center`}>
                <Icon size={16} className={s.color} />
              </div>
              <span className={`text-xl font-800 font-tabular ${s.color}`}>{s.value}</span>
            </div>
            <p className="text-xs font-600 text-muted-foreground mb-2">{s.label}</p>
            <div className="h-1.5 bg-muted rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full progress-bar-fill ${s.barColor}`}
                style={{ width: `${s.bar}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}