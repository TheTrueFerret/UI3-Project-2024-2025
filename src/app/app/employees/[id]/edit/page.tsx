"use client";

import { ErrorCard } from "@/components/universal/ErrorCard";
import { LoadingIcon } from "@/components/universal/LoadingIcon";
import { MainContent } from "@/components/universal/MainContent";
import { SecondaryButton } from "@/components/universal/buttons/SecondaryButton";
import { useUser } from "@/hooks/useUser";
import { UserFormData, userSchema } from "@/schema/UserSchema";
import { useRouter } from "next/navigation";
import { EmployeeForm } from "@/components/employees/EmployeeForm";
import { use, useContext } from "react";
import { User } from "@/models/User";
import { SecurityContext } from "@/context/SecurityContext";

export default function EditEmployeePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const resolvedParams = use(params);
  const { user, isLoading, isError, updateUser, isUpdating, isUpdateError } =
    useUser(resolvedParams.id);
  const { user: loggedInUser, isAdmin } = useContext(SecurityContext);

  if (isLoading) return <LoadingIcon />;
  if (isError || !user) return <ErrorCard />;

  const defaultValues: UserFormData = {
    firstname: user.firstname,
    lastname: user.lastname,
    email: user.email,
    phoneNumber: user.phoneNumber ?? "",
    bio: user.bio ?? "",
    skills: user.skills ?? [],
    role: (user.role as UserFormData["role"]) ?? "user",
    status: (user.status as UserFormData["status"]) ?? "office",
    profilePicture: user.profilePicture ?? "",
  };

  async function onSubmit(data: UserFormData) {
    const updatedUser: User = {
      ...user,
      ...data,
      id: resolvedParams.id,
      deskId: user?.deskId ?? null,
      phoneNumber: data.phoneNumber ?? "",
      bio: data.bio ?? "",
    };

    await updateUser(updatedUser);
    router.push(`/app/employees/${resolvedParams.id}`);
  }

  if (!isAdmin() && loggedInUser?.id !== user.id) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="mb-4 text-6xl text-red-500">🚫</div>
          <h1 className="mb-2 text-2xl font-bold">Access Denied</h1>
          <p className="text-gray-600">
            You don't have permission to access this page.
          </p>
        </div>
      </div>
    );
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

      {isUpdateError && (
        <div className="mt-6 rounded-lg border border-red-200 bg-red-50 p-4">
          <p className="text-sm text-red-600">
            Error updating employee: {String(isUpdateError)}
          </p>
        </div>
      )}
    </MainContent>
  );
}
