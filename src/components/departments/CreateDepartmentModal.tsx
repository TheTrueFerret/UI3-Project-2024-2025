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
    const departmentData = { id: Date.now().toString(), ...data };
    await createDepartment(departmentData);
    onClose();
  }

  return (
    <Modal title="Create Department" onClose={onClose}>
      <DepartmentForm
        onSubmit={handleCreate}
        onCancel={onClose}
        submitLabel="Create"
      />
    </Modal>
  );
}
