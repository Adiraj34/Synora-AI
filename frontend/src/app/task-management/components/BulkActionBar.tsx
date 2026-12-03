
'use client';

import React from 'react';

import {
  Trash2,
  CheckCheck,
  X,
  RotateCcw,
  Loader2,
} from 'lucide-react';

import type { TaskStatus } from './TaskManagementContent';

interface BulkActionBarProps {
  selectedCount: number;
  onDelete: () => Promise<void>;
  onStatusChange: (status: TaskStatus) => Promise<void>;
  onClear: () => void;
  processing: boolean;
}

export default function BulkActionBar({
  selectedCount,
  onDelete,
  onStatusChange,
  onClear,
  processing,
}: BulkActionBarProps) {

  if (selectedCount === 0) return null;

  return (
    <div className="animate-slide-up fixed bottom-6 left-1/2 -translate-x-1/2 z-40 flex items-center gap-3 px-5 py-3 bg-foreground text-background rounded-2xl shadow-xl border border-white/10">

      <span className="text-sm font-600 text-background/80 mr-1">
        {selectedCount} selected
      </span>

      <div className="w-px h-5 bg-background/20" />

      {processing && (
        <div
          role="status"
          className="flex items-center gap-2 text-sm text-background"
        >
          <Loader2
            size={15}
            className="animate-spin"
          />
          Processing...
        </div>
      )}

      <button
        type="button"
        disabled={processing}
        onClick={() => onStatusChange('completed')}
        className="flex items-center gap-1.5 text-sm font-500 text-green-400 hover:text-green-300 transition-colors px-2 py-1 rounded-lg hover:bg-white/5 disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <CheckCheck size={15} />
        Complete
      </button>

      <button
        type="button"
        disabled={processing}
        onClick={() => onStatusChange('inprogress')}
        className="flex items-center gap-1.5 text-sm font-500 text-blue-400 hover:text-blue-300 transition-colors px-2 py-1 rounded-lg hover:bg-white/5 disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <RotateCcw size={15} />
        In Progress
      </button>

      <button
        type="button"
        disabled={processing}
        onClick={onDelete}
        className="flex items-center gap-1.5 text-sm font-500 text-red-400 hover:text-red-300 transition-colors px-2 py-1 rounded-lg hover:bg-white/5 disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <Trash2 size={15} />
        Delete
      </button>

      <div className="w-px h-5 bg-background/20" />

      <button
        type="button"
        disabled={processing}
        onClick={onClear}
        className="p-1 rounded-lg hover:bg-white/10 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        title="Clear selection"
      >
        <X
          size={16}
          className="text-background/60"
        />
      </button>

    </div>
  );
}
