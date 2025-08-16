"use client";
import React, { useState } from "react";
import { useDepartments } from "@/hooks/useDepartments";
import { Modal } from "./../universal/Modal";
import { SecondaryButton } from "./../universal/SecondaryButton";
import { PrimaryButton } from "./../universal/PrimaryButton";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

export default function CreateDepartmentModal({ isOpen, onClose }: Props) {
  if (!isOpen) return null;

  const { isCreatingDepartment, createDepartment } = useDepartments();

  const [form, setForm] = useState({
    name: "",
    description: "",
    width: 0,
    height: 0,
  });
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);

  async function handleCreate(e?: React.FormEvent) {
    e?.preventDefault();
    setCreateError(null);

    if (!form.name.trim()) {
      setCreateError("Name is required.");
      return;
    }
    if (!createDepartment) {
      setCreateError("Create action is not available.");
      return;
    }

    setCreating(true);
    try {
      await createDepartment({
        id: null,
        name: form.name.trim(),
        description: form.description.trim(),
        width: form.width,
        height: form.height
      });

      // Reset form and close modal on success
      setForm({ name: "", description: "", height: 0, width: 0 });
      onClose();

      // If your useDepartments hook exposes a refetch/mutate function,
      // consider calling it here to update the list immediately.
    } catch (err: any) {
      setCreateError(err?.message || "Failed to create department.");
    } finally {
      setCreating(false);
    }
  }

  return (
    <Modal title="Create Department" onClose={onClose}>
      <form onSubmit={handleCreate} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-neutral-700">
            Name
          </label>
          <input
            value={form.name}
            onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))}
            className="mt-2 w-full rounded-xl border border-neutral-100
                       px-4 py-2 text-sm bg-neutral-50 focus:outline-none
                       focus:ring-2 focus:ring-neutral-200"
            placeholder="Engineering"
            required
            aria-label="Department name"
          />
        </div>

        <div className="w-full flex flex-row gap-6">
          <div>
            <label className="block text-sm font-medium text-neutral-700">
              width
            </label>
            <input
              value={form.width}
              onChange={(e) =>
                setForm((s) => ({ ...s, width: Number(e.target.value) }))
              }
              className="mt-2 w-full rounded-xl border border-neutral-100
                       px-4 py-2 text-sm bg-neutral-50 focus:outline-none
                       focus:ring-2 focus:ring-neutral-200"
              placeholder="Engineering"
              required
              aria-label="Department width"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700">
              height
            </label>
            <input
              value={form.height}
              onChange={(e) =>
                setForm((s) => ({ ...s, height: Number(e.target.value) }))
              }
              className="mt-2 w-full rounded-xl border border-neutral-100
                       px-4 py-2 text-sm bg-neutral-50 focus:outline-none
                       focus:ring-2 focus:ring-neutral-200"
              placeholder=""
              required
              aria-label="Department height"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-700">
            Description
          </label>
          <textarea
            value={form.description}
            onChange={(e) =>
              setForm((s) => ({ ...s, description: e.target.value }))
            }
            className="mt-2 w-full rounded-xl border border-neutral-100
                       px-4 py-2 text-sm bg-neutral-50 focus:outline-none
                       focus:ring-2 focus:ring-neutral-200 resize-none"
            rows={4}
            placeholder="Short description (optional)"
            aria-label="Department description"
          />
        </div>

        {createError ? (
          <div className="text-sm text-red-600" role="alert">
            {createError}
          </div>
        ) : null}

        <div className="flex items-center justify-end gap-3 pt-2">
          <SecondaryButton name={"Cancel"} onClick={onClose} />
          <PrimaryButton name={creating ? "Creating..." : "Create"} onClick={handleCreate} />
        </div>
      </form>
    </Modal>
  );
}
