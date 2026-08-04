'use client';
import React from 'react';
import {
  Sparkles, CheckSquare, Flame, BookOpen, Clock, TrendingUp, TrendingDown, AlertTriangle,
} from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


// Grid plan: 6 cards → grid-cols-4
// Row 1: AI Score hero spans 2 cols + Tasks card + Habit card
// Row 2: Learning card + Focus card + Deadlines alert card spans 2 cols

interface MetricCardProps {
  id: string;
  title: string;
  value: string;
  subtitle: string;
  icon: React.ElementType;
  trend?: { value: string; positive: boolean };
  variant?: 'hero' | 'default' | 'warning';
  colSpan?: string;
  detail?: string;
}

function MetricCard({ title, value, subtitle, icon: Icon, trend, variant = 'default', colSpan = '', detail }: MetricCardProps) {
  const isHero = variant === 'hero';
  const isWarning = variant === 'warning';

  return (
    <div className={`
      card-elevated card-hover p-5 flex flex-col justify-between min-h-[140px] relative overflow-hidden
      ${colSpan}
      ${isHero ? 'bg-gradient-to-br from-primary to-blue-700' : ''}
      ${isWarning ? 'border-amber-200 bg-amber-50' : ''}
    `}>
      {/* Background decoration for hero */}
      {isHero && (
        <div className="absolute right-[-20px] top-[-20px] w-32 h-32 rounded-full opacity-10 bg-white" />
      )}

      <div className="flex items-start justify-between">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
          isHero ? 'bg-white/20' : isWarning ? 'bg-amber-100' : 'bg-muted'
        }`}>
          <Icon size={20} className={isHero ? 'text-white' : isWarning ? 'text-amber-600' : 'text-muted-foreground'} />
        </div>
        {trend && (
          <div className={`flex items-center gap-1 text-xs font-600 px-2 py-1 rounded-full ${
            trend.positive
              ? isHero ? 'bg-white/15 text-white' : 'bg-green-50 text-green-600' : isHero ?'bg-white/15 text-white' : 'bg-red-50 text-red-500'
          }`}>
            {trend.positive ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
            {trend.value}
          </div>
        )}
      </div>

      <div>
        <p className={`text-xs font-600 uppercase tracking-wider mb-1 ${
          isHero ? 'text-white/70' : isWarning ? 'text-amber-600' : 'text-muted-foreground'
        }`}>{title}</p>
        <p className={`text-3xl font-800 font-tabular leading-none ${
          isHero ? 'text-white' : isWarning ? 'text-amber-700' : 'text-foreground'
        }`}>{value}</p>
        <p className={`text-xs mt-1.5 ${
          isHero ? 'text-white/65' : isWarning ? 'text-amber-600' : 'text-muted-foreground'
        }`}>{subtitle}</p>
        {detail && (
          <p className={`text-xs mt-0.5 font-500 ${isHero ? 'text-white/80' : 'text-foreground'}`}>{detail}</p>
        )}
      </div>
    </div>
  );
}

import { DashboardData } from "@/types/dashboard";
interface MetricsBentoGridProps {
    dashboard: DashboardData;
}
export default function MetricsBentoGrid({
    dashboard,
}: MetricsBentoGridProps) {
  const metrics: MetricCardProps[] = [
  {
    id: "metric-score",
    title: "AI Productivity Score",
    value: dashboard.score.toString(),
    subtitle: "Updated just now",
    detail: "Calculated from your activity",
    icon: Sparkles,
    trend: {
      value: `${dashboard.score}%`,
      positive: dashboard.score >= 70,
    },
    variant: "hero",
    colSpan: "md:col-span-2",
  },

  {
    id: "metric-tasks",
    title: "Tasks Completed",
    value: `${dashboard.tasks.completed}/${dashboard.tasks.total}`,
    subtitle: `${dashboard.tasks.total - dashboard.tasks.completed} remaining`,
    icon: CheckSquare,
    trend: {
      value:
        dashboard.tasks.total > 0
          ? `${Math.round(
              (dashboard.tasks.completed / dashboard.tasks.total) * 100
            )}%`
          : "0%",
      positive: true,
    },
  },

  {
    id: "metric-streak",
    title: "Habit Streak",
    value: dashboard.habits.streak.toString(),
    subtitle: "Current streak",
    icon: Flame,
    trend: {
      value: `${dashboard.habits.streak} days`,
      positive: dashboard.habits.streak > 0,
    },
  },

  {
    id: "metric-learning",
    title: "Learning Hours",
    value: `${dashboard.learning.hours}h`,
    subtitle: "Total learning",
    icon: BookOpen,
    trend: {
      value: `${dashboard.learning.hours}h`,
      positive: true,
    },
  },

  {
    id: "metric-focus",
    title: "Focus Time",
    value: `${dashboard.learning.hours}h`,
    subtitle: "Today's focus",
    icon: Clock,
  },

  {
    id: "metric-deadlines",
    title: "Upcoming Schedule",
    value: dashboard.schedule.pending.toString(),
    subtitle: "Pending events",
    icon: AlertTriangle,
    variant: "warning",
    colSpan: "md:col-span-2",
  },
];
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-4 gap-4">
      {metrics.map(m => (
        <MetricCard key={m.id} {...m} />
      ))}
    </div>
  );
}