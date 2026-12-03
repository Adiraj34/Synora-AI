
'use client';

import React, {
  useEffect,
  useState,
} from 'react';

import { usePathname } from 'next/navigation';

import Sidebar from './Sidebar';
import Topbar from './Topbar';

import {
  DashboardProvider,
  useDashboard,
} from '@/context/DashboardContext';

import {
  TaskProvider,
  useTasks,
} from '@/context/TaskContext';

interface AppLayoutProps {
  children: React.ReactNode;
  activeRoute: string;
}

export default function AppLayout({
  children,
  activeRoute,
}: AppLayoutProps) {
  return (
    <TaskProvider>
      <DashboardProvider>
        <AppLayoutContent activeRoute={activeRoute}>
          {children}
        </AppLayoutContent>
      </DashboardProvider>
    </TaskProvider>
  );
}

function AppLayoutContent({
  children,
  activeRoute,
}: AppLayoutProps) {
  const pathname = usePathname();

  const [
    sidebarCollapsed,
    setSidebarCollapsed,
  ] = useState(false);

  const [
    mobileSidebarOpen,
    setMobileSidebarOpen,
  ] = useState(false);

  const { taskCount } = useTasks();

  const { dashboard } = useDashboard();


  useEffect(() => {
    setMobileSidebarOpen(false);
  }, [pathname]);

  const currentRoute = pathname || activeRoute;

  const userName =
    dashboard?.user?.name || 'User';

  const userEmail =
    dashboard?.user?.email || '';

  return (
    <div className="flex h-screen overflow-hidden bg-background">

      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 z-40 modal-backdrop lg:hidden"
          onClick={() =>
            setMobileSidebarOpen(false)
          }
        />
      )}

      <Sidebar
        collapsed={sidebarCollapsed}
        mobileOpen={mobileSidebarOpen}
        onToggleCollapse={() =>
          setSidebarCollapsed(
            previous => !previous
          )
        }
        onMobileClose={() =>
          setMobileSidebarOpen(false)
        }
        activeRoute={currentRoute}
        taskCount={taskCount}
      />

      <div
        className="flex flex-col flex-1 min-w-0 overflow-hidden content-transition"
        style={{ marginLeft: 0 }}
      >
        <Topbar
          onMobileMenuOpen={() =>
            setMobileSidebarOpen(true)
          }
          sidebarCollapsed={sidebarCollapsed}
          score={dashboard?.score ?? 0}
          userName={userName}
          userEmail={userEmail}
        />

        <main className="flex-1 overflow-y-auto scrollbar-thin">
          <div className="px-6 lg:px-8 xl:px-10 2xl:px-12 py-6 max-w-screen-2xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
