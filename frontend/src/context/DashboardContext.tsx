
'use client';

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  ReactNode,
} from 'react';

import { getDashboard } from '@/services/dashboard.service';
import { DashboardData } from '@/types/dashboard';
import { useTasks } from '@/context/TaskContext';

interface DashboardContextType {
  dashboard: DashboardData | null;
  loading: boolean;
  error: string | null;
  refreshDashboard: () => Promise<void>;
}

const DashboardContext = createContext<
  DashboardContextType | undefined
>(undefined);

export function DashboardProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [dashboard, setDashboard] =
    useState<DashboardData | null>(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] =
    useState<string | null>(null);

  const {
    tasks,
    loading: tasksLoading,
  } = useTasks();

  const requestId = React.useRef(0);

  const refreshDashboard = useCallback(async () => {
    const currentRequest = ++requestId.current;

    setError(null);

    try {
      const data = await getDashboard();

      if (currentRequest === requestId.current) {
        setDashboard(data);
      }

    } catch (error) {
      if (currentRequest === requestId.current) {
        console.error(
          'Failed to load dashboard:',
          error
        );

        setError('Failed to load dashboard');
      }

    } finally {
      if (currentRequest === requestId.current) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    if (tasksLoading) return;

    void refreshDashboard();

    return () => {
      requestId.current++;
    };
  }, [tasks, tasksLoading, refreshDashboard]);

  return (
    <DashboardContext.Provider
      value={{
        dashboard,
        loading,
        error,
        refreshDashboard,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const context = useContext(DashboardContext);

  if (context === undefined) {
    throw new Error(
      'useDashboard must be used within a DashboardProvider'
    );
  }

  return context;
}
