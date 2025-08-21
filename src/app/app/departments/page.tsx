"use client";

import CreateDepartmentModal from "@/components/departments/CreateDepartmentModal";
import { DepartmentItem } from "@/components/departments/DepartmentItem";
import { EditDepartmentModal } from "@/components/departments/EditDepartmentModal";
import { ErrorCard } from "@/components/universal/ErrorCard";
import { LoadingIcon } from "@/components/universal/LoadingIcon";
import { MainContent } from "@/components/universal/MainContent";
import { PrimaryButton } from "@/components/universal/buttons/PrimaryButton";
import { SecurityContext } from "@/context/SecurityContext";
import { useDepartments } from "@/hooks/useDepartments";
import { useDesks } from "@/hooks/useDesks";
import { useUsers } from "@/hooks/useUsers";
import { Department } from "@/models/Department";
import { DepartmentFormData } from "@/schema/DepartmentSchema";
import { useContext, useState } from "react";

export default function DepartmentsPage() {
  const { departments, isError, isLoading, deleteDepartment } =
    useDepartments();

  const { deleteDesks } = useDesks(null);
  const { unassignUsers } = useUsers();

  const [showCreate, setShowCreate] = useState(false);
  const [showEdit, setShowEdit] = useState(false);

  const [selectedDepartment, setSelectedDepartment] =
    useState<Department | null>(null);

  const { isAdmin } = useContext(SecurityContext);


  if (isLoading) {
    return <LoadingIcon />;
  }

  if (isError) {
    return <ErrorCard />;
  }


  async function handleDelete(departmentId: string) {
    try {
      const deletedDeskIds: string[] = await deleteDesks(departmentId);

      await unassignUsers(deletedDeskIds);

      await deleteDepartment(departmentId);
    } catch (error) {
      console.error("Failed to delete department:", error);
      return <ErrorCard />;
    }
  }

  
  return (
    <MainContent>
      <header className="mb-6 flex w-full flex-row justify-between">
        <div>
          <h1 className="text-2xl font-bold">Departments</h1>
          <p className="mt-1 text-sm text-neutral-600">
            Browse departments - click any card to open.
          </p>
        </div>

        <div className="mt-1">
          {isAdmin() && (
            <PrimaryButton
              name={"Create Department"}
              onClick={() => setShowCreate(true)}
            />
          )}
        </div>
      </header>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {departments?.map((d) => (
          <DepartmentItem
            key={d.id}
            department={d}
            onEdit={() => {
              // store selected department then open the edit modal
              setSelectedDepartment({
                id: d.id,
                name: d.name,
                description: d.description,
                image: d.image ?? "",
                width: d.width ?? 0,
                height: d.height ?? 0,
              });
              setShowEdit(true);
            }}
            onDelete={() => handleDelete(d.id ?? 0)}
          />
        ))}
      </div>
      <CreateDepartmentModal
        isOpen={showCreate}
        onClose={() => setShowCreate(false)}
      />
      <EditDepartmentModal
        isOpen={showEdit}
        onClose={() => {
          setShowEdit(false);
          setSelectedDepartment(null);
        }}
        department={selectedDepartment ?? undefined}
      />
    </MainContent>
  );
}
