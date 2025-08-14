"use client";
import CreateDepartmentModal from "@/components/CreateDepartmentModal";
import { DepartmentItem } from "@/components/DepartmentItem";
import { PrimaryButton } from "@/components/universal/PrimaryButton";
import { useDepartments } from "@/hooks/useDepartments";
import { useState } from "react";

export default function DepartmentsPage() {
  const { departments, isError, isLoading } = useDepartments();
  const [showCreate, setShowCreate] = useState(false);

  return (
    <div className="flex flex-col min-h-screen p-8 bg-neutral-50">
      <div className="max-w-7xl w-full mx-auto">
        <header className="flex flex-row justify-between w-full mb-6">
          <div>
            <h1 className="text-2xl font-bold">Departments</h1>
            <p className="text-sm text-neutral-600 mt-1">
              Browse departments - click any card to open.
            </p>
          </div>

          <div className="mt-1">
            <PrimaryButton name={"Create Department"} onClick={() => setShowCreate(true)}/>
          </div>
        </header>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="animate-pulse bg-white shadow-xl rounded-2xl p-5 h-28"
              />
            ))}
          </div>
        ) : isError ? (
          <div className="p-6 bg-white shadow-xl rounded-2xl text-red-600">
            Unable to load departments. Try refreshing.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {departments?.map(
              (d: { id: string | null; name: string; description?: string }) => (
                <DepartmentItem
                  key={d.id}
                  id={d.id}
                  name={d.name}
                  description={d.description}
                />
              )
            )}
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
