export interface DashboardData {
  user: {
    name: string;
    email: string;
  };

  tasks: {
    completed: number;
    total: number;
  };

  habits: {
    completed: number;
    total: number;
    streak: number;
  };

  learning: {
    minutes: number;
    hours: number;
  };

  schedule: {
    pending: number;
  };

  score: number;
}