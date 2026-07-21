import React from 'react';
import MetricsBentoGrid from './MetricsBentoGrid';
import ProductivityChart from './ProductivityChart';
import HabitProgressSection from './HabitProgress';
import AIInsightsPanel from './AllInsightsPanel';
import SmartDailyPlan from './SmartDailyPlanner';
import UpcomingSchedule from './UpcomingSchedule';
import QuickActions from './QuickActions';

export default function DashboardContent() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-700 text-foreground">
            Good afternoon, Aryan 👋
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Sunday, July 20, 2026 · Your AI Copilot has 3 suggestions for you today
          </p>
        </div>
        <QuickActions />
      </div>

      {/* Bento KPI grid */}
      <MetricsBentoGrid />

      {/* Charts + AI insights row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 2xl:grid-cols-3 gap-5">
        <div className="lg:col-span-2">
          <ProductivityChart />
        </div>
        <AIInsightsPanel />
      </div>

      {/* Habits + Daily Plan + Schedule row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 2xl:grid-cols-3 gap-5">
        <HabitProgressSection />
        <SmartDailyPlan />
        <UpcomingSchedule />
      </div>
    </div>
  );
}