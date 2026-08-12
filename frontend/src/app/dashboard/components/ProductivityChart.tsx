'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { Skeleton } from '@/components/ui/LoadingSkeleton';
import { TrendingUp } from 'lucide-react';
import { DashboardData } from '@/types/dashboard';

const ProductivityChartInner = dynamic(
  () => import('./ProductivityChartCard'),
  {
    ssr: false,
    loading: () => <Skeleton className="h-64 w-full" />,
  }
);

interface ProductivityChartProps {
  dashboard: DashboardData;
}

export default function ProductivityChart({
  dashboard,
}: ProductivityChartProps) {

  return (
    <div className="card-elevated p-5 h-full">

      <div className="flex items-center justify-between mb-4">

        <div>
          <h3 className="text-base font-700 text-foreground">
            Weekly Productivity Trend
          </h3>

          <p className="text-xs text-muted-foreground mt-0.5">
            AI Score · Tasks — last 14 days
          </p>
        </div>

        <div className="flex items-center gap-1.5 text-xs font-600 text-green-600 bg-green-50 px-2.5 py-1 rounded-full">
          <TrendingUp size={13} />
          Productivity
        </div>

      </div>

      <ProductivityChartInner dashboard={dashboard} />

    </div>
  );
}