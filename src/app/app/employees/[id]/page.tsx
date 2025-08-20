"use client";

import { AccountIcon } from "@/components/universal/AccountIcon";
import { ErrorCard } from "@/components/universal/ErrorCard";
import { LoadingIcon } from "@/components/universal/LoadingIcon";
import { MainContent } from "@/components/universal/MainContent";
import { RoleBadge } from "@/components/universal/RoleBadge";
import { StatusBadge } from "@/components/universal/StatusBadge";
import { PrimaryButton } from "@/components/universal/buttons/PrimaryButton";
import { SecondaryButton } from "@/components/universal/buttons/SecondaryButton";
import { SecurityContext } from "@/context/SecurityContext";
import { useDesk } from "@/hooks/useDesk";
import { useDesks } from "@/hooks/useDesks";
import { useUser } from "@/hooks/useUser";
import Link from "next/link";
import React, { use, useContext } from "react";

export default function EmployeePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = use(params);
  const { user, isLoading, isError } = useUser(resolvedParams.id);
  const { user: loggedInUser, isAdmin } = useContext(SecurityContext);
  const { desk } = useDesk(user?.deskId ?? "");

  // Skills component
  function SkillsGrid({ skills }: { skills: string[] }) {
    return (
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <span
            key={index}
            className="inline-flex items-center rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-700"
          >
            {skill}
          </span>
        ))}
      </div>
    );
  }

  if (isLoading) {
    return <LoadingIcon />;
  }

  if (isError || user == null) {
    return <ErrorCard />;
  }

  return (
    <MainContent>
      <header className="flex w-full flex-row items-center justify-between pb-4">
        <SecondaryButton
          name={"Back"}
          href={`/app/employees`}
          icon={"icon-[material-symbols--arrow-back-rounded]"}
        />
        {/* Edit Button */}
        {(isAdmin() || loggedInUser?.id == user.id) && (
          <PrimaryButton
            href={`/app/employees/${user.id}/edit`}
            name={"Edit Employee"}
            icon={"icon-[material-symbols--edit-rounded]"}
          />
        )}
      </header>
      <div className="flex h-full min-h-[600px] flex-col gap-8 lg:flex-row">
        {/* LEFT SIDE - Profile Card */}
        <div className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 lg:w-2/5 dark:border-zinc-800 dark:bg-black">
          <div className="flex flex-col items-center text-center">
            {/* Large Profile Image */}
            <div className="mb-6">
              <AccountIcon user={user} large={true} />
            </div>

            {/* Name */}
            <h1 className="mb-2 text-3xl font-bold">
              {user.firstname} {user.lastname}
            </h1>

            {/* Status & Role Badges */}
            <div className="mb-8 flex flex-wrap justify-center gap-3">
              <StatusBadge status={user.status} />
              <RoleBadge user={user} />
            </div>

            {/* Contact Information */}
            <div className="w-full space-y-4 text-left">
              <div className="flex items-center justify-between border-b border-gray-100 py-3 dark:border-zinc-800">
                <span className="font-medium text-gray-600">📧 Email</span>
                <span className="font-semibold">{user.email}</span>
              </div>

              <div className="flex items-center justify-between border-b border-gray-100 py-3 dark:border-zinc-800">
                <span className="font-medium text-gray-600">📞 Phone</span>
                <span className="font-semibold">{user.phoneNumber}</span>
              </div>

              <div className="flex items-center justify-between border-b border-gray-100 py-3 dark:border-zinc-800">
                <span className="font-medium text-gray-600">
                  🆔 Employee ID
                </span>
                <span className="font-semibold">#{user.id}</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - Details Card */}
        <div className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 lg:w-3/5 dark:border-zinc-800 dark:bg-black">
          <h2 className="mb-8 text-2xl font-bold">Employee Details</h2>

          <div className="space-y-8">
            {/* Bio Section */}
            <div>
              <h3 className="mb-4 flex items-center text-lg font-semibold">
                <span className="mr-3 text-xl">📝</span>
                About
              </h3>
              <div className="rounded-xl border border-gray-200 bg-gray-50 p-6 dark:border-zinc-800 dark:bg-zinc-950">
                {user.bio ? (
                  <p className="leading-relaxed">{user.bio}</p>
                ) : (
                  <p className="text-gray-500 italic">No bio available</p>
                )}
              </div>
            </div>

            {/* Skills Section */}
            <div>
              <h3 className="mb-4 flex items-center text-lg font-semibold">
                <span className="mr-3 text-xl">🚀</span>
                Skills & Expertise
              </h3>
              <div className="rounded-xl bg-gray-50 p-6 dark:bg-zinc-950">
                {user.skills && user.skills.length > 0 ? (
                  <SkillsGrid skills={user.skills} />
                ) : (
                  <p className="text-gray-500 italic">No skills listed</p>
                )}
              </div>
            </div>

            {/* Desk Location Button - Placeholder for future implementation */}
            <div className="pt-4">
              {user.deskId ? (
                <Link
                  href={`/app/departments/${desk?.departmentId}?highlightDesk=${desk?.id}`}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition-colors hover:bg-blue-700"
                >
                  📍 View Desk Location
                </Link>
              ) : (
                <button
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-gray-300 px-6 py-3 font-medium text-white"
                  disabled
                  title="This employee is not assigned to a desk"
                >
                  📍 No Desk Assigned
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </MainContent>
  );
}
