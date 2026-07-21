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

const metrics: MetricCardProps[] = [
  {
    id: 'metric-score',
    title: 'AI Productivity Score',
    value: '82',
    subtitle: 'Updated 15 min ago · Top 18% of users',
    detail: '↑ +7 pts from yesterday',
    icon: Sparkles,
    trend: { value: '+7 pts', positive: true },
    variant: 'hero',
    colSpan: 'md:col-span-2',
  },
  {
    id: 'metric-tasks',
    title: 'Tasks Completed',
    value: '9/14',
    subtitle: 'Today · 5 remaining',
    icon: CheckSquare,
    trend: { value: '64%', positive: true },
  },
  {
    id: 'metric-streak',
    title: 'Habit Streak',
    value: '14',
    subtitle: 'Consecutive days · 🔥 On fire!',
    icon: Flame,
    trend: { value: '+1 day', positive: true },
  },
  {
    id: 'metric-learning',
    title: 'Learning Hours',
    value: '11.5h',
    subtitle: 'This week · Goal: 10h ✓',
    icon: BookOpen,
    trend: { value: '+1.5h', positive: true },
  },
  {
    id: 'metric-focus',
    title: 'Focus Time Today',
    value: '3h 20m',
    subtitle: 'Deep work sessions · 2 blocks',
    icon: Clock,
    trend: { value: '-40m', positive: false },
  },
  {
    id: 'metric-deadlines',
    title: 'Upcoming Deadlines',
    value: '3',
    subtitle: 'Due within 48 hours — review now',
    icon: AlertTriangle,
    variant: 'warning',
    colSpan: 'md:col-span-2',
  },
];

export default function MetricsBentoGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-4 gap-4">
      {metrics.map(m => (
        <MetricCard key={m.id} {...m} />
      ))}
    </div>
  );
}