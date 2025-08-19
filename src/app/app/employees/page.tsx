"use client";

import CreateEmployeeModal from "@/components/employees/CreateEmployeeModal";
import { EmployeeItem } from "@/components/employees/EmployeeItem";
import { ErrorCard } from "@/components/universal/ErrorCard";
import { LoadingIcon } from "@/components/universal/LoadingIcon";
import { MainContent } from "@/components/universal/MainContent";
import { PrimaryButton } from "@/components/universal/buttons/PrimaryButton";
import { SecurityContext } from "@/context/SecurityContext";
import { useUsers } from "@/hooks/useUsers";
import { useContext, useState } from "react";

export default function EmployeesPage() {
  const { users, isLoading, isError, deleteUser } = useUsers();
  const [showCreate, setShowCreate] = useState(false);
  const { isAdmin } = useContext(SecurityContext);

  if (isLoading) {
    return <LoadingIcon />;
  }

  if (isError) {
    return <ErrorCard />;
  }

  return (
    <MainContent>
      <header className="mb-6 flex w-full flex-row justify-between">
        <div>
          <h1 className="text-2xl font-bold">Employees</h1>
          <p className="mt-1 text-sm text-neutral-600">
            Browse departments - click any card to open.
          </p>
        </div>

        <div className="mt-1">
          {isAdmin() && (
            <PrimaryButton
              name={"New Employee"}
              onClick={() => setShowCreate(true)}
            />
          )}
        </div>
      </header>

      <div className="flex flex-col justify-center gap-4">
        {users?.map((u) => (
          <EmployeeItem key={u.id} user={u} onDelete={() => deleteUser(u.id)} />
        ))}
      </div>
      <CreateEmployeeModal
        isOpen={showCreate}
        onClose={() => setShowCreate(false)}
      />
    </MainContent>
  );
}
