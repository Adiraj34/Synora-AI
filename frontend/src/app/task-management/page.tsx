import React from 'react';
import AppLayout from '@/components/AppLayout';
import TaskManagementContent from './components/TaskManagementContent';

export default function TaskManagementPage() {
  return (
    <AppLayout activeRoute="/task-management">
      <TaskManagementContent />
    </AppLayout>
  );
}