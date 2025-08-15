'use client'

import { PrimaryButton } from "@/components/universal/PrimaryButton";
import { useState } from "react";

export default function EmployeesPage() {
  const [showCreate, setShowCreate] = useState(false);

  return (
    <div className="flex flex-col min-h-screen p-8 bg-neutral-50">
      <div className="max-w-7xl w-full mx-auto">
        <header className="flex flex-row justify-between w-full mb-6">
          <div>
            <h1 className="text-2xl font-bold">Employees</h1>
            <p className="text-sm text-neutral-600 mt-1">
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
      </div>
    </div>
  );
}
