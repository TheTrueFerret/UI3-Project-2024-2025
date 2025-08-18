"use client";
import React, { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { PrimaryButton } from "../universal/buttons/PrimaryButton";
import { SecondaryButton } from "../universal/buttons/SecondaryButton";
import { DepartmentFormData, departmentSchema } from "@/schema/DepartmentSchema";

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
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<DepartmentFormData>({
    resolver: zodResolver(departmentSchema),
    defaultValues: defaultValues ?? {
      id: null,
      name: "",
      description: "",
      image: "",
      width: 0,
      height: 0,
    },
  });

  async function submit(data: DepartmentFormData) {
    setServerError(null);
    try {
      await onSubmit(data);
    } catch (err: any) {
      // Map server-side field errors to RHF setError if response includes them.
      // Example:
      // if (err.field && err.message) setError(err.field, { message: err.message });
      const message = err?.message ?? "Something went wrong";
      setServerError(message);
    }
  }

  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-4">
      <input type="hidden" {...register("id", { valueAsNumber: false })} />

      <div>
        <label className="block text-sm font-medium text-neutral-700">
          Name
        </label>
        <input
          {...register("name")}
          aria-invalid={!!errors.name}
          className="mt-2 w-full rounded-xl border border-neutral-100 bg-neutral-50 px-4 py-2 text-sm focus:ring-2 focus:ring-neutral-200 focus:outline-none"
          placeholder="Engineering"
        />
        {errors.name ? (
          <p className="mt-1 text-sm text-red-600">{String(errors.name.message)}</p>
        ) : null}
      </div>

      <div className="flex w-full flex-row gap-6">
        <div>
          <label className="block text-sm font-medium text-neutral-700">
            Width
          </label>
          <input
            type="number"
            {...register("width", { valueAsNumber: true })}
            aria-invalid={!!errors.width}
            className="mt-2 w-full rounded-xl border border-neutral-100 bg-neutral-50 px-4 py-2 text-sm focus:ring-2 focus:ring-neutral-200 focus:outline-none"
          />
          {errors.width ? (
            <p className="mt-1 text-sm text-red-600">
              {String(errors.width.message)}
            </p>
          ) : null}
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-700">
            Height
          </label>
          <input
            type="number"
            {...register("height", { valueAsNumber: true })}
            aria-invalid={!!errors.height}
            className="mt-2 w-full rounded-xl border border-neutral-100 bg-neutral-50 px-4 py-2 text-sm focus:ring-2 focus:ring-neutral-200 focus:outline-none"
          />
          {errors.height ? (
            <p className="mt-1 text-sm text-red-600">
              {String(errors.height.message)}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-neutral-700">
          Description
        </label>
        <textarea
          {...register("description")}
          aria-invalid={!!errors.description}
          className="mt-2 w-full resize-none rounded-xl border border-neutral-100 bg-neutral-50 px-4 py-2 text-sm focus:ring-2 focus:ring-neutral-200 focus:outline-none"
          rows={4}
          placeholder="Short description"
        />
        {errors.description ? (
          <p className="mt-1 text-sm text-red-600">
            {String(errors.description.message)}
          </p>
        ) : null}
      </div>

      <div>
        <label className="block text-sm font-medium text-neutral-700">
          Image (URL or path)
        </label>
        <input
          {...register("image")}
          aria-invalid={!!errors.image}
          className="mt-2 w-full rounded-xl border border-neutral-100 bg-neutral-50 px-4 py-2 text-sm focus:ring-2 focus:ring-neutral-200 focus:outline-none"
          placeholder="https://example.com/image.png"
        />
        {errors.image ? (
          <p className="mt-1 text-sm text-red-600">{String(errors.image.message)}</p>
        ) : null}
      </div>

      {serverError ? (
        <div className="text-sm text-red-600" role="alert">
          {serverError}
        </div>
      ) : null}

      <div className="flex items-center justify-end gap-3 pt-2">
        <SecondaryButton name={"Cancel"} onClick={onCancel} />
        <PrimaryButton
          name={isSubmitting ? `${submitLabel}...` : submitLabel}
          // PrimaryButton should be a simple button, but if it expects onClick,
          // it will not need it here because this is submit.
        />
      </div>
    </form>
  );
}