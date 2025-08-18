"use client";
import { useDepartments } from "@/hooks/useDepartments";
import { Modal } from "./../universal/Modal";
import { DepartmentFormData } from "@/schema/DepartmentSchema";
import { DepartmentForm } from "./DepartmentForm";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

export default function CreateDepartmentModal({ isOpen, onClose }: Props) {
  if (!isOpen) return null;
  const { createDepartment } = useDepartments();

  async function handleCreate(data: DepartmentFormData) {
    if (!createDepartment) {
      throw new Error("Create action is not available.");
    }

    // Ensure id is null for new record
    await createDepartment({
      ...data,
      id: null,
    });

    // close on success
    onClose();
  }

  return (
    <Modal title="Create Department" onClose={onClose}>
      <DepartmentForm onSubmit={handleCreate} onCancel={onClose} submitLabel="Create" />
    </Modal>
  );
}