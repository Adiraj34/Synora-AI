'use client';

import React, { useState } from 'react';

import { useDashboard } from '@/context/DashboardContext';

import MetricsBentoGrid from './MetricsBentoGrid';
import ProductivityChart from './ProductivityChart';
import HabitProgressSection from './HabitProgress';
import AIInsightsPanel from './AllInsightsPanel';
import SmartDailyPlan from './SmartDailyPlanner';
import UpcomingSchedule from './UpcomingSchedule';
import QuickActions from './QuickActions';

export default function DashboardContent() {

  const {
    dashboard,
    loading,
    error,
    refreshDashboard,
  } = useDashboard();

  const [scheduleModalOpen, setScheduleModalOpen] =
  useState(false);

  if (loading && !dashboard) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-sm text-muted-foreground">
          Loading Dashboard...
        </p>
      </div>
    );
  }

  if (!dashboard) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">

        <p className="text-sm text-red-500">
          {error ?? 'Dashboard unavailable'}
        </p>

        <button
          type="button"
          onClick={() => void refreshDashboard()}
          className="btn-primary"
        >
          Try Again
        </button>

      </div>
    );
  }

  const formattedUserName = dashboard.user.name
    .trim()
    .toLowerCase()
    .replace(/\b\w/g, char => char.toUpperCase());

  const hour = new Date().getHours();

  const greeting =
    hour < 12
      ? 'Good morning'
      : hour < 17
        ? 'Good afternoon'
        : 'Good evening';

  return (
    <div className="space-y-6 animate-fade-in">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

        <div>
          <h1 className="text-2xl font-700 text-foreground">
            {greeting}, {formattedUserName} 👋
          </h1>

          <p className="text-sm text-muted-foreground mt-1">
            Welcome back to Synora AI
          </p>
        </div>

      </div>

      <QuickActions
        onAddSchedule={() => setScheduleModalOpen(true)}
      />
      

      {/* Refresh error */}
      {error && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-red-500/20 p-3">

          <p className="text-sm text-red-500">
            Unable to refresh dashboard. Showing last available data.
          </p>

          <button
            type="button"
            onClick={() => void refreshDashboard()}
            className="text-sm text-primary font-600"
          >
            Retry
          </button>

        </div>
      )}

      {/* Metrics */}
      <MetricsBentoGrid dashboard={dashboard} />

      {/* Productivity and AI insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 2xl:grid-cols-3 gap-5">

        <div className="lg:col-span-2">
          <ProductivityChart dashboard={dashboard} />
        </div>

        <AIInsightsPanel />

      </div>

      {/* Habits, daily plan and schedule */}
      <div className="grid grid-cols-1 lg:grid-cols-3 2xl:grid-cols-3 gap-5">

        <HabitProgressSection dashboard={dashboard} />

        <SmartDailyPlan />

        <UpcomingSchedule
          dashboard={dashboard}
          addModalOpen={scheduleModalOpen}
          onOpenAddModal={() => setScheduleModalOpen(true)}
          onCloseAddModal={() => setScheduleModalOpen(false)}
        />

      </div>

    </div>
  );
}
