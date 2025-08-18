import { useDepartments } from "@/hooks/useDepartments";
import { DepartmentFormData } from "@/schema/DepartmentSchema";
import { Modal } from "../universal/Modal";
import { DepartmentForm } from "./DepartmentForm";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  department?: DepartmentFormData;
};

export function EditDepartmentModal({ isOpen, onClose, department }: Props) {
  if (!isOpen) return null;
  const { updateDepartment } = useDepartments();

  async function handleUpdate(data: DepartmentFormData) {
    if (!updateDepartment) throw new Error("Update action not available");
    await updateDepartment(data);
    onClose();
  }

  return (
    <Modal title="Edit Department" onClose={onClose}>
      <DepartmentForm
        defaultValues={department}
        onSubmit={handleUpdate}
        onCancel={onClose}
        submitLabel="Update"
      />
    </Modal>
  );
}