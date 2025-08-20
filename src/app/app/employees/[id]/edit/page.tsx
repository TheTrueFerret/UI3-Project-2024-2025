"use client";

import { ErrorCard } from "@/components/universal/ErrorCard";
import { LoadingIcon } from "@/components/universal/LoadingIcon";
import { MainContent } from "@/components/universal/MainContent";
import { SecondaryButton } from "@/components/universal/buttons/SecondaryButton";
import { useUser } from "@/hooks/useUser";
import { UserFormData, userSchema } from "@/schema/UserSchema";
import { useRouter } from "next/navigation";
import { EmployeeForm } from "@/components/employees/EmployeeForm";
import { use } from "react";

export default function EditEmployeePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const resolvedParams = use(params);
  const { user, isLoading, isError, updateUserAsync, isUpdating, updateError } =
    useUser(resolvedParams.id);

  if (isLoading) return <LoadingIcon />;
  if (isError || !user) return <ErrorCard />;

  const defaultValues: UserFormData = {
    firstname: user.firstname,
    lastname: user.lastname,
    email: user.email,
    phoneNumber: user.phoneNumber,
    bio: user.bio ?? "",
    skills: user.skills ?? [],
    role: (user.role as UserFormData["role"]) ?? "user",
    status: (user.status as UserFormData["status"]) ?? "office",
  };

  async function onSubmit(data: UserFormData) {
    const updatedUser = {
      ...user,
      ...data,
      id: resolvedParams.id,
      deskId: user?.deskId ?? null 
    };

    await updateUserAsync(updatedUser);
    router.push(`/app/employees/${resolvedParams.id}`);
  }

  return (
    <MainContent>
      <header className="mb-6 flex w-full flex-row items-center justify-between">
        <div className="flex items-center gap-4">
          <SecondaryButton
            name={"Back"}
            href={`/app/employees/${resolvedParams.id}`}
            icon={"icon-[material-symbols--arrow-back-rounded]"}
          />
          <h1 className="text-2xl font-bold">
            Editing Employee: {user.firstname} {user.lastname}
          </h1>
        </div>
      </header>

      {/* EmployeeForm will initialize with defaultValues.
          key={user.id} forces a remount when a different user is loaded */}
      <EmployeeForm
        key={user.id ?? "edit-employee"}
        defaultValues={defaultValues}
        onSubmit={onSubmit}
        onCancel={() => router.push(`/app/employees/${resolvedParams.id}`)}
        submitLabel={isUpdating ? "Saving..." : "Save Changes"}
      />

      {updateError && (
        <div className="mt-6 rounded-lg border border-red-200 bg-red-50 p-4">
          <p className="text-sm text-red-600">
            Error updating employee:{" "}
            {String(updateError.message ?? updateError)}
          </p>
        </div>
      )}
    </MainContent>
  );
}
