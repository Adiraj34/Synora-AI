'use client';
import React from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend,
} from 'recharts';

const data = [
  { day: 'Jul 7', score: 68, focus: 2.5, tasks: 7 },
  { day: 'Jul 8', score: 74, focus: 3.1, tasks: 9 },
  { day: 'Jul 9', score: 71, focus: 2.8, tasks: 8 },
  { day: 'Jul 10', score: 58, focus: 1.5, tasks: 4 },
  { day: 'Jul 11', score: 62, focus: 1.8, tasks: 5 },
  { day: 'Jul 12', score: 77, focus: 3.4, tasks: 10 },
  { day: 'Jul 13', score: 80, focus: 3.8, tasks: 11 },
  { day: 'Jul 14', score: 75, focus: 3.2, tasks: 9 },
  { day: 'Jul 15', score: 69, focus: 2.4, tasks: 7 },
  { day: 'Jul 16', score: 72, focus: 2.9, tasks: 8 },
  { day: 'Jul 17', score: 78, focus: 3.5, tasks: 10 },
  { day: 'Jul 18', score: 65, focus: 2.0, tasks: 6 },
  { day: 'Jul 19', score: 76, focus: 3.3, tasks: 9 },
  { day: 'Jul 20', score: 82, focus: 3.7, tasks: 11 },
];

interface TooltipPayload {
  name: string;
  value: number;
  color: string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayload[];
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="bg-card border border-border rounded-xl p-3 shadow-lg text-xs min-w-[140px]">
      <p className="font-700 text-foreground mb-2">{label}</p>
      {payload.map((p, i) => (
        <div key={`tt-${i}`} className="flex items-center justify-between gap-4 mb-1">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
            <span className="text-muted-foreground capitalize">{p.name}</span>
          </div>
          <span className="font-600 text-foreground font-tabular">{p.value}</span>
        </div>
      ))}
    </div>
  );
}

export default function ProductivityChartInner() {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <AreaChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id="gradScore" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.2} />
            <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="gradFocus" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--secondary)" stopOpacity={0.2} />
            <stop offset="95%" stopColor="var(--secondary)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
        <XAxis
          dataKey="day"
          tick={{ fontSize: 11, fill: 'var(--muted-foreground)', fontFamily: 'var(--font-sans)' }}
          axisLine={false}
          tickLine={false}
          interval={1}
        />
        <YAxis
          tick={{ fontSize: 11, fill: 'var(--muted-foreground)', fontFamily: 'var(--font-sans)' }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip content={<CustomTooltip />} />
        <Legend
          wrapperStyle={{ fontSize: '12px', fontFamily: 'var(--font-sans)', paddingTop: '12px' }}
        />
        <Area
          type="monotone"
          dataKey="score"
          name="AI Score"
          stroke="var(--primary)"
          strokeWidth={2.5}
          fill="url(#gradScore)"
          dot={false}
          activeDot={{ r: 5, fill: 'var(--primary)', strokeWidth: 0 }}
        />
        <Area
          type="monotone"
          dataKey="tasks"
          name="Tasks Done"
          stroke="var(--secondary)"
          strokeWidth={2}
          fill="url(#gradFocus)"
          dot={false}
          activeDot={{ r: 4, fill: 'var(--secondary)', strokeWidth: 0 }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}