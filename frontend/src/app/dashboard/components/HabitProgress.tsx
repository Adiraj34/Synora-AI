'use client';
import React, { useState } from 'react';
import { Check, Flame } from 'lucide-react';
import { toast } from 'sonner';

interface Habit {
  id: string;
  name: string;
  streak: number;
  completedToday: boolean;
  weekDays: boolean[];
  color: string;
  progress: number;
}

const initialHabits: Habit[] = [
  { id: 'habit-meditate', name: 'Morning Meditation', streak: 14, completedToday: true, weekDays: [true, true, true, true, false, true, false], color: '#8B5CF6', progress: 85 },
  { id: 'habit-exercise', name: 'Daily Exercise', streak: 7, completedToday: false, weekDays: [true, false, true, true, true, false, false], color: '#14B8A6', progress: 60 },
  { id: 'habit-reading', name: 'Evening Reading', streak: 21, completedToday: true, weekDays: [true, true, true, true, true, true, false], color: '#2563EB', progress: 92 },
  { id: 'habit-water', name: 'Drink 2L Water', streak: 5, completedToday: false, weekDays: [true, true, false, true, true, false, false], color: '#06B6D4', progress: 45 },
];

const weekLabels = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

interface HabitRingProps {
  progress: number;
  color: string;
  size?: number;
}

function HabitRing({ progress, color, size = 36 }: HabitRingProps) {
  const r = (size / 2) - 5;
  const circ = 2 * Math.PI * r;
  const offset = circ - (progress / 100) * circ;

  return (
    <svg width={size} height={size} className="flex-shrink-0 -rotate-90">
      <circle cx={size / 2} cy={size / 2} r={r} className="habit-ring-bg" />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        className="habit-ring-fill"
        stroke={color}
        strokeDasharray={circ}
        strokeDashoffset={offset}
      />
    </svg>
  );
}

import { DashboardData } from "@/types/dashboard";
interface HabitProgressSectionProps {
  dashboard: DashboardData;
}
export default function HabitProgressSection({
  dashboard,
}: HabitProgressSectionProps) {
  const [habits, setHabits] = useState(initialHabits);

  const toggleHabit = (id: string) => {
    setHabits(prev => prev.map(h => {
      if (h.id !== id) return h;
      const nowCompleted = !h.completedToday;
      if (nowCompleted) {
        toast.success(`${h.name} completed! 🔥 Streak: ${h.streak + 1} days`);
      }
      return {
        ...h,
        completedToday: nowCompleted,
        streak: nowCompleted ? h.streak + 1 : Math.max(0, h.streak - 1),
        progress: nowCompleted ? Math.min(100, h.progress + 15) : Math.max(0, h.progress - 15),
      };
    }));
  };

  const completedCount = habits.filter(h => h.completedToday).length;

  return (
    <div className="card-elevated p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base font-700 text-foreground">Today&apos;s Habits</h3>
          <p className="text-xs text-muted-foreground mt-0.5">{completedCount}/{habits.length} completed today</p>
        </div>
        <div className="flex items-center gap-1.5 text-xs font-700 text-orange-500">
          <Flame size={14} />
          14-day streak
        </div>
      </div>

      {/* Progress bar */}
      <div className="mb-4">
        <div className="flex justify-between text-xs mb-1.5">
          <span className="text-muted-foreground">Daily progress</span>
          <span className="font-600 text-foreground">{Math.round((completedCount / habits.length) * 100)}%</span>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full rounded-full progress-bar-fill bg-gradient-to-r from-primary to-secondary"
            style={{ width: `${(completedCount / habits.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Habit list */}
      <div className="space-y-3">
        {habits.map(habit => (
          <div key={habit.id} className="flex items-center gap-3">
            <HabitRing progress={habit.progress} color={habit.color} />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <p className={`text-sm font-600 truncate ${habit.completedToday ? 'text-muted-foreground line-through' : 'text-foreground'}`}>
                  {habit.name}
                </p>
                <div className="flex items-center gap-1 text-xs text-orange-500 ml-2 flex-shrink-0">
                  <Flame size={11} />
                  <span className="font-600">{habit.streak}</span>
                </div>
              </div>
              {/* Week calendar dots */}
              <div className="flex gap-1">
                {weekLabels.map((label, i) => (
                  <div key={`${habit.id}-week-${i}`} className="flex flex-col items-center gap-0.5">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-600 ${
                      habit.weekDays[i]
                        ? 'text-white' :'bg-muted text-muted-foreground'
                    }`}
                      style={habit.weekDays[i] ? { backgroundColor: habit.color } : {}}
                    >
                      {habit.weekDays[i] ? '✓' : label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <button
              onClick={() => toggleHabit(habit.id)}
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 flex-shrink-0 ${
                habit.completedToday
                  ? 'bg-green-100 text-green-600 border-2 border-green-300' :'bg-muted text-muted-foreground border-2 border-border hover:border-green-300 hover:bg-green-50'
              }`}
              title={habit.completedToday ? 'Mark as incomplete' : 'Mark as complete'}
            >
              {habit.completedToday && <Check size={14} />}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}