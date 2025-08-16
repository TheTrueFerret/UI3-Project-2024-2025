'use client';

import { AccountIcon } from "@/components/universal/AccountIcon"
import { useUser } from "@/hooks/useUser";

export default function EmployeePage({ params }: { params: { id: number } }) {
  const { user, isLoading, isError } = useUser(params.id);

  return (
    <div className="flex flex-col min-h-screen p-8 bg-neutral-50">
      <div className="max-w-7xl w-full mx-auto">
        {isLoading ? (
          <div>
          {/* TODO loading state component */}
          </div>
        ) : isError || user == null ? (
          <div className="p-6 bg-white shadow-xl rounded-2xl text-red-600">
            Unable to load departments. Try refreshing.
          </div>
        ) : (
        <header className="flex flex-row justify-between w-full mb-6">
          <AccountIcon user={user} />
          <h1>Employee Page</h1>
          <p>Employee ID: {params.id}</p>
        </header>
        )}
      </div>
    </div>
  );
}
