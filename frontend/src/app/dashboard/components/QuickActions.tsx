'use client';
import React from 'react';
import Link from 'next/link';
import { Plus, Zap, CalendarPlus } from 'lucide-react';
import { toast } from 'sonner';

export default function QuickActions() {
  return (
    <div className="flex items-center gap-2">
      <Link
        href="/task-management"
        className="btn-primary btn-scale text-sm py-2 px-4"
      >
        <Plus size={16} />
        <span className="hidden sm:inline">Add Task</span>
      </Link>
      <button
        onClick={() => toast?.info('AI is generating your focus plan…')}
        className="btn-secondary btn-scale text-sm py-2 px-4"
      >
        <Zap size={16} />
        <span className="hidden sm:inline">AI Focus</span>
      </button>
      <button
        onClick={() => toast?.info('Schedule event — connect calendar integration')}
        className="btn-secondary btn-scale text-sm py-2 px-4 hidden md:flex"
      >
        <CalendarPlus size={16} />
        <span className="hidden lg:inline">Schedule</span>
      </button>
    </div>
  );
}