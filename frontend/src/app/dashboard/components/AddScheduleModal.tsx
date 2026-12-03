"use client";

import React from "react";
import { useForm } from "react-hook-form";
import Modal from "@/components/ui/Modal";
import {
  createSchedule,
  ScheduleCreate,
  Schedule,
} from "@/services/schedule.service";
import { toast } from "sonner";

interface AddScheduleModalProps {
  open: boolean;
  onClose: () => void;
  onCreated: (schedule: Schedule) => void;
}

interface ScheduleFormData {
  title: string;
  description: string;
  date: string;
  start_time: string;
  end_time: string;
}

export default function AddScheduleModal({
  open,
  onClose,
  onCreated,
}: AddScheduleModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ScheduleFormData>({
    defaultValues: {
      title: "",
      description: "",
      date: "",
      start_time: "",
      end_time: "",
    },
  });

  const [loading, setLoading] = React.useState(false);

  const onSubmit = async (data: ScheduleFormData) => {
    try {
      setLoading(true);

      const payload: ScheduleCreate = {
        title: data.title,
        description: data.description || undefined,
        date: data.date,
        start_time: data.start_time,
        end_time: data.end_time,
      };

      const createdSchedule = await createSchedule(payload);

      onCreated(createdSchedule);

      toast.success("Schedule created successfully");

      reset();
      onClose();

    } catch (error) {
      console.error(
        "Failed to create schedule:",
        error
      );

      toast.error(
        "Failed to create schedule"
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Add Time Slot"
      subtitle="Add an event to your schedule"
      size="lg"
      footer={
        <>
          <button
            type="button"
            onClick={onClose}
            className="btn-secondary btn-scale text-sm py-2 px-5"
          >
            Cancel
          </button>

          <button
            type="submit"
            form="add-schedule-form"
            disabled={loading}
            className="btn-primary btn-scale text-sm py-2 px-5"
          >
            {loading
              ? "Creating..."
              : "Create Schedule"}
          </button>
        </>
      }
    >
      <form
        id="add-schedule-form"
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4"
      >

        {/* Title */}
        <div>
          <label className="block text-sm font-600 mb-1.5">
            Title
          </label>

          <input
            type="text"
            placeholder="e.g. Study Python"
            className="input-field"
            {...register("title", {
              required: "Title is required",
            })}
          />

          {errors.title && (
            <p className="text-xs text-red-500 mt-1">
              {errors.title.message}
            </p>
          )}
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-600 mb-1.5">
            Description
          </label>

          <textarea
            rows={3}
            placeholder="What will you work on?"
            className="input-field resize-none"
            {...register("description")}
          />
        </div>

        {/* Date */}
        <div>
          <label className="block text-sm font-600 mb-1.5">
            Date
          </label>

          <input
            type="date"
            className="input-field"
            {...register("date", {
              required: "Date is required",
            })}
          />

          {errors.date && (
            <p className="text-xs text-red-500 mt-1">
              {errors.date.message}
            </p>
          )}
        </div>

        {/* Time */}
        <div className="grid grid-cols-2 gap-4">

          <div>
            <label className="block text-sm font-600 mb-1.5">
              Start time
            </label>

            <input
              type="time"
              className="input-field"
              {...register("start_time", {
                required: "Start time is required",
              })}
            />

            {errors.start_time && (
              <p className="text-xs text-red-500 mt-1">
                {errors.start_time.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-600 mb-1.5">
              End time
            </label>

            <input
              type="time"
              className="input-field"
              {...register("end_time", {
                required: "End time is required",
              })}
            />

            {errors.end_time && (
              <p className="text-xs text-red-500 mt-1">
                {errors.end_time.message}
              </p>
            )}
          </div>

        </div>

      </form>
    </Modal>
  );
}