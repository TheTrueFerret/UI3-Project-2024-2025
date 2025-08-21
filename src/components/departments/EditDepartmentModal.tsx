import { useDepartments } from "@/hooks/useDepartments";
import { DepartmentFormData } from "@/schema/DepartmentSchema";
import { Modal } from "../universal/Modal";
import { DepartmentForm } from "./DepartmentForm";
import { Department } from "@/models/Department";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  department?: Department;
};

export function EditDepartmentModal({ isOpen, onClose, department }: Props) {
  if (!isOpen) return null;
  const { updateDepartment } = useDepartments();

  async function onSubmit(data: DepartmentFormData) {
    if (!updateDepartment) throw new Error("Update action not available");

    const updatedDepartment: Department = {
      ...data,
      id: department?.id ?? "",
    };
    await updateDepartment(updatedDepartment);
    onClose();
  }

  return (
    <Modal title="Edit Department" onClose={onClose}>
      <DepartmentForm
        defaultValues={department}
        onSubmit={onSubmit}
        onCancel={onClose}
        submitLabel="Update"
      />
    </Modal>
  );
}
