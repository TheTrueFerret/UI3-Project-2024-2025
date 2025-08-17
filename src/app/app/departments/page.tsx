"use client";
import CreateDepartmentModal from "@/components/departments/CreateDepartmentModal";
import { DepartmentItem } from "@/components/departments/DepartmentItem";
import { PrimaryButton } from "@/components/universal/PrimaryButton";
import { useDepartments } from "@/hooks/useDepartments";
import { useState } from "react";

export default function DepartmentsPage() {
  const { departments, isError, isLoading } = useDepartments();
  const [showCreate, setShowCreate] = useState(false);

  return (
    <div className="flex min-h-screen flex-col p-8">
      <div className="mx-auto w-full max-w-7xl">
        <header className="mb-6 flex w-full flex-row justify-between">
          <div>
            <h1 className="text-2xl font-bold">Departments</h1>
            <p className="mt-1 text-sm text-neutral-600">
              Browse departments - click any card to open.
            </p>
          </div>

          <div className="mt-1">
            <PrimaryButton
              name={"Create Department"}
              onClick={() => setShowCreate(true)}
            />
          </div>
        </header>

        {isLoading ? (
          <div>{/* TODO loading state component */}</div>
        ) : isError ? (
          <div className="rounded-2xl bg-white p-6 text-red-600 shadow-xl">
            Unable to load departments. Try refreshing.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {departments?.map((d) => (
              <DepartmentItem key={d.id} department={d} />
            ))}
          </div>
        )}
      </div>
      <CreateDepartmentModal
        isOpen={showCreate}
        onClose={() => setShowCreate(false)}
      />
    </div>
  );
}
