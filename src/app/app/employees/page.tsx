"use client";

import CreateEmployeeModal from "@/components/employees/CreateEmployeeModal";
import { EmployeeItem } from "@/components/employees/EmployeeItem";
import { SkillFilter } from "@/components/employees/SkillFilter";
import { ErrorCard } from "@/components/universal/ErrorCard";
import { LoadingIcon } from "@/components/universal/LoadingIcon";
import { MainContent } from "@/components/universal/MainContent";
import { NameFilter } from "@/components/universal/NameFilter";
import { PrimaryButton } from "@/components/universal/buttons/PrimaryButton";
import { SecondaryButton } from "@/components/universal/buttons/SecondaryButton";
import { SecurityContext } from "@/context/SecurityContext";
import { useUsers } from "@/hooks/useUsers";
import { useCallback, useContext, useMemo, useState } from "react";

export default function EmployeesPage() {
  const { users, isLoading, isError, deleteUser } = useUsers();
  const [showCreate, setShowCreate] = useState(false);
  const { isAdmin } = useContext(SecurityContext);

  const [nameFilter, setNameFilter] = useState("");
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);

  const normalized = useCallback((s: string) => s.trim().toLowerCase(), []);

  const filteredUsers = useMemo(() => {
    if (!users) return [];
    const nameQ = normalized(nameFilter);
    const skillsQ = selectedSkills.map((s) => s.trim().toLowerCase());

    return users.filter((u) => {
      const lastName = (u.lastname ?? "").toString();
      const firstName = (u.firstname ?? "").toString();
      if (
        nameQ &&
        !lastName.toLowerCase().includes(nameQ) &&
        !firstName.toLowerCase().includes(nameQ)
      ) {
        return false;
      }

      if (skillsQ.length > 0) {
        const userSkills = (u.skills ?? []).map((s: string) =>
          s.toString().toLowerCase(),
        );
        for (const req of skillsQ) {
          if (!userSkills.includes(req)) {
            return false;
          }
        }
      }

      return true;
    });
  }, [users, nameFilter, selectedSkills]);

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

      {/* Filter area */}
      <section className="mb-6 rounded-2xl border border-neutral-200 bg-white p-4 dark:border-zinc-800 dark:bg-black">
        <div className="flex flex-col justify-start gap-3 sm:flex-row sm:items-start sm:gap-4">
          <div className="flex flex-1 flex-col">
            <NameFilter nameFilter={nameFilter} setNameFilter={setNameFilter} />
          </div>

          <div className="flex flex-1 flex-col">
            <SkillFilter skills={selectedSkills} onChange={setSelectedSkills} />
          </div>

          <div className="flex flex-row items-center justify-center gap-2 self-center">
            <div className="flex h-11 items-center">
              <SecondaryButton
                onClick={() => {
                  setNameFilter("");
                  setSelectedSkills([]);
                }}
                name="Clear Filters"
              />
            </div>

            <div className="flex justify-center text-sm text-neutral-600">
              {filteredUsers.length} shown
            </div>
          </div>
        </div>
      </section>

      <div className="flex flex-col justify-center gap-4">
        {filteredUsers.length === 0 ? (
          <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6 text-center text-neutral-600 dark:border-zinc-800 dark:bg-black">
            No employees match the current filters.
          </div>
        ) : (
          filteredUsers.map((u) => (
            <EmployeeItem
              key={u.id}
              user={u}
              onDelete={() => deleteUser(u.id)}
            />
          ))
        )}
      </div>
      <CreateEmployeeModal
        isOpen={showCreate}
        onClose={() => setShowCreate(false)}
      />
    </MainContent>
  );
}
