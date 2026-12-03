"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";

interface UpdateProgressModalProps {
  open: boolean;
  progress: number;
  taskTitle: string;
  onClose: () => void;
  onSave: (progress: number) => Promise<void>;
}

export default function UpdateProgressModal({
  open,
  progress: initialProgress,
  taskTitle,
  onClose,
  onSave,
}: UpdateProgressModalProps) {

  const [progress, setProgress] =
    useState(initialProgress);

  const [saving, setSaving] =
    useState(false);


  useEffect(() => {
    setProgress(initialProgress);
  }, [initialProgress]);


  if (!open) {
    return null;
  }


  const handleSave = async () => {
    try {
      setSaving(true);

      await onSave(progress);

      onClose();

    } catch (error) {
      console.error(
        "Failed to save progress:",
        error
      );

    } finally {
      setSaving(false);
    }
  };


  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">

      <div className="w-full max-w-md rounded-xl bg-background p-6 shadow-xl">

        <div className="mb-6 flex items-center justify-between">

          <div>
            <h2 className="text-lg font-semibold">
              Update Progress
            </h2>

            <p className="text-sm text-muted-foreground">
              {taskTitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-2 hover:bg-muted"
          >
            <X size={18} />
          </button>

        </div>


        <div className="mb-6">

          <div className="mb-2 flex justify-between">

            <span className="text-sm">
              Progress
            </span>

            <span className="font-semibold">
              {progress}%
            </span>

          </div>


          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={progress}
            onChange={(event) =>
              setProgress(
                Number(event.target.value)
              )
            }
            className="h-2 w-full cursor-pointer appearance-none rounded-full"
            style={{
              background:
                `linear-gradient(
                  to right,
                  hsl(var(--primary)) ${progress}%,
                  hsl(var(--muted)) ${progress}%
                )`,
            }}
          />

        </div>


        <div className="flex justify-end gap-3">

          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className="rounded-md border px-4 py-2"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="rounded-md bg-primary px-4 py-2 text-primary-foreground"
          >
            {saving
              ? "Saving..."
              : "Save Progress"}
          </button>

        </div>

      </div>

    </div>
  );
}