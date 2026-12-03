'use client';

import React from 'react';
import Link from 'next/link';
import { Plus, Zap, CalendarPlus } from 'lucide-react';
import { toast } from 'sonner';

interface QuickActionsProps {
  onAddSchedule: () => void;
}

export default function QuickActions({
  onAddSchedule,
}: QuickActionsProps) {
  return (
    <div className="flex items-center gap-2">

      <Link
        href="/task-management?action=create"
        className="btn-primary btn-scale text-sm py-2 px-4"
        aria-label="Add Task"
      >
        <Plus size={16} />
        <span className="hidden sm:inline">
          Add Task
        </span>
      </Link>

      <button
        type="button"
        onClick={() =>
          toast.info('AI Focus is coming soon')
        }
        className="btn-secondary btn-scale text-sm py-2 px-4"
        aria-label="AI Focus"
      >
        <Zap size={16} />
        <span className="hidden sm:inline">
          AI Focus
        </span>
      </button>

      <button
        type="button"
        onClick={onAddSchedule}
        className="btn-secondary btn-scale text-sm py-2 px-4 hidden md:flex"
        aria-label="Add Schedule"
      >
        <CalendarPlus size={16} />
        <span className="hidden lg:inline">
          Schedule
        </span>
      </button>

    </div>
  );
}