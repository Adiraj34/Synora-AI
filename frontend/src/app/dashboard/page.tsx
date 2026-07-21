import React from 'react';
import AppLayout from '@/components/AppLayout';
import DashboardContent from './components/DashboardContainer';

export default function DashboardPage() {
  return (
    <AppLayout activeRoute="/dashboard">
      <DashboardContent />
    </AppLayout>
  );
}