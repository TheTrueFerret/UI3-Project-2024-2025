"use client";

import React from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { PrimaryButton } from "../universal/buttons/PrimaryButton";
import { SecondaryButton } from "../universal/buttons/SecondaryButton";
import {
  DepartmentFormData,
  departmentSchema,
} from "@/schema/DepartmentSchema";

type Props = {
  defaultValues?: DepartmentFormData;
  onSubmit: (data: DepartmentFormData) => Promise<void> | void;
  onCancel?: () => void;
  submitLabel?: string;
};

export function DepartmentForm({
  defaultValues,
  onSubmit,
  onCancel,
  submitLabel = "Save",
}: Props) {
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
  } = useForm<DepartmentFormData>({
    resolver: zodResolver(departmentSchema),
    defaultValues: defaultValues ?? {
      name: "",
      description: "",
      image: "",
      width: 0,
      height: 0,
    },
  });

  const description = watch("description");

  async function submit(data: DepartmentFormData) {
    await onSubmit(data);
  }

  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-4">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-zinc-400">
            Name <span className="text-rose-600">*</span>
          </label>
          <Controller
            control={control}
            name="name"
            render={({ field }) => (
              <input
                {...field}
                type="text"
                className={`w-full appearance-none rounded-xl border-2 px-3 py-2 focus:border-indigo-600 focus:outline-indigo-600 focus:outline-none ${
                  errors.name
                    ? "border-red-500"
                    : "border-gray-300 dark:border-zinc-600"
                }`}
                placeholder="Engineering"
              />
            )}
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-500">
              {String(errors.name.message)}
            </p>
          )}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-zinc-400">
            Image (URL or path) <span className="text-rose-600">*</span>
          </label>
          <Controller
            control={control}
            name="image"
            render={({ field }) => (
              <input
                {...field}
                type="text"
                className={`w-full appearance-none rounded-xl border-2 px-3 py-2 focus:border-indigo-600 focus:outline-indigo-600 focus:outline-none ${
                  errors.image
                    ? "border-red-500"
                    : "border-gray-300 dark:border-zinc-600"
                }`}
                placeholder="https://example.com/image.png"
              />
            )}
          />
          {errors.image && (
            <p className="mt-1 text-sm text-red-500">
              {String(errors.image.message)}
            </p>
          )}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-zinc-400">
            Width <span className="text-rose-600">*</span>
          </label>
          <Controller
            control={control}
            name="width"
            render={({ field }) => (
              <input
                {...field}
                type="number"
                className={`w-full appearance-none rounded-xl border-2 px-3 py-2 focus:border-indigo-600 focus:outline-indigo-600 focus:outline-none ${
                  errors.width
                    ? "border-red-500"
                    : "border-gray-300 dark:border-zinc-600"
                }`}
                onChange={(e) =>
                  field.onChange(
                    e.target.value === "" ? undefined : Number(e.target.value),
                  )
                }
                value={field.value ?? ""}
              />
            )}
          />
          {errors.width && (
            <p className="mt-1 text-sm text-red-500">
              {String(errors.width.message)}
            </p>
          )}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-zinc-400">
            Height <span className="text-rose-600">*</span>
          </label>
          <Controller
            control={control}
            name="height"
            render={({ field }) => (
              <input
                {...field}
                type="number"
                className={`w-full appearance-none rounded-xl border-2 px-3 py-2 focus:border-indigo-600 focus:outline-indigo-600 focus:outline-none ${
                  errors.height
                    ? "border-red-500"
                    : "border-gray-300 dark:border-zinc-600"
                }`}
                onChange={(e) =>
                  field.onChange(
                    e.target.value === "" ? undefined : Number(e.target.value),
                  )
                }
                value={field.value ?? ""}
              />
            )}
          />
          {errors.height && (
            <p className="mt-1 text-sm text-red-500">
              {String(errors.height.message)}
            </p>
          )}
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-zinc-400">
          Description
        </label>
        <Controller
          control={control}
          name="description"
          render={({ field }) => (
            <textarea
              {...field}
              rows={4}
              className={`w-full appearance-none rounded-xl border-2 px-3 py-2 focus:border-indigo-600 focus:outline-indigo-600 focus:outline-none ${
                errors.description
                  ? "border-red-500"
                  : "border-gray-300 dark:border-zinc-600"
              }`}
              placeholder="Short description"
            />
          )}
        />
        {errors.description && (
          <p className="mt-1 text-sm text-red-500">
            {String(errors.description.message)}
          </p>
        )}
        <p className="mt-1 text-sm text-gray-500">
          {(description || "").length}/500 characters
        </p>
      </div>

      <div className="flex items-center justify-end gap-3 pt-2">
        <SecondaryButton name={"Cancel"} onClick={onCancel} />
        <PrimaryButton
          name={isSubmitting ? `${submitLabel}...` : submitLabel}
          type="submit"
        />
      </div>
    </form>
  );
}
