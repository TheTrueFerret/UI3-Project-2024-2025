"use client";

import { EmployeeItem } from "@/components/employees/EmployeeItem";
import { PrimaryButton } from "@/components/universal/PrimaryButton";
import { useUsers } from "@/hooks/useUsers";
import { useState } from "react";

export default function EmployeesPage() {
  const { users, isLoading, isError } = useUsers();
  const [showCreate, setShowCreate] = useState(false);

  return (
    <div className="flex min-h-screen flex-col p-8">
      <div className="mx-auto w-full max-w-7xl">
        <header className="mb-6 flex w-full flex-row justify-between">
          <div>
            <h1 className="text-2xl font-bold">Employees</h1>
            <p className="mt-1 text-sm text-neutral-600">
              Browse departments - click any card to open.
            </p>
          </div>

          <div className="mt-1">
            <PrimaryButton
              name={"New Employee"}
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
          <div className="flex flex-col justify-center gap-6">
            {users?.map((e) => (
              <EmployeeItem key={e.id} user={e} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
