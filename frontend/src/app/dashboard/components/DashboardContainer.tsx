"use client";

import React, { useEffect, useState } from "react";
import { DashboardData } from "@/types/dashboard";
import MetricsBentoGrid from "./MetricsBentoGrid";
import ProductivityChart from "./ProductivityChart";
import HabitProgressSection from "./HabitProgress";
import AIInsightsPanel from "./AllInsightsPanel";
import SmartDailyPlan from "./SmartDailyPlanner";
import UpcomingSchedule from "./UpcomingSchedule";
import QuickActions from "./QuickActions";

import { getDashboard } from "@/services/dashboard.service";

export default function DashboardContent() {

  const [dashboard, setDashboard] = useState<DashboardData | null>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const loadDashboard = async () => {

      try {

        const data = await getDashboard();

        setDashboard(data);

      } catch (error) {

        console.error(error);

      } finally {

        setLoading(false);

      }

    };

    loadDashboard();

  }, []);

  if (loading || !dashboard) {
    return <div>Loading Dashboard...</div>;
  }

  return (

    <div className="space-y-6 animate-fade-in">

      {/* Header */}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

        <div>

          <h1 className="text-2xl font-700 text-foreground">

            Good afternoon, {dashboard.user.name} 👋

          </h1>

          <p className="text-sm text-muted-foreground mt-1">

            Welcome back to Synora AI

          </p>

        </div>

        <QuickActions />

      </div>

      <MetricsBentoGrid dashboard={dashboard} />

      <div className="grid grid-cols-1 lg:grid-cols-3 2xl:grid-cols-3 gap-5">

        <div className="lg:col-span-2">

          <ProductivityChart dashboard={dashboard}/>

        </div>

        <AIInsightsPanel />

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 2xl:grid-cols-3 gap-5">

        <HabitProgressSection dashboard={dashboard} />

        <SmartDailyPlan />

        <UpcomingSchedule dashboard={dashboard} />

      </div>

    </div>

  );

}