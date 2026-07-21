import React from 'react';

type BadgeVariant = 'critical' | 'high' | 'medium' | 'low' | 'todo' | 'inprogress' | 'completed' | 'blocked' | 'default';

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  critical: 'priority-critical',
  high: 'priority-high',
  medium: 'priority-medium',
  low: 'priority-low',
  todo: 'status-todo',
  inprogress: 'status-inprogress',
  completed: 'status-completed',
  blocked: 'status-blocked',
  default: 'bg-muted text-muted-foreground border border-border',
};

export default function Badge({ variant = 'default', children, className = '' }: BadgeProps) {
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-600 px-2 py-0.5 rounded-full ${variantClasses[variant]} ${className}`}>
      {children}
    </span>
  );
}