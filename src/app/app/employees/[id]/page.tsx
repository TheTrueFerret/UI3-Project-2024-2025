"use client";

import { AccountIcon } from "@/components/universal/AccountIcon";
import { ErrorCard } from "@/components/universal/ErrorCard";
import { LoadingIcon } from "@/components/universal/LoadingIcon";
import { MainContent } from "@/components/universal/MainContent";
import { StatusBadge } from "@/components/universal/StatusBadge";
import { SecondaryButton } from "@/components/universal/buttons/SecondaryButton";
import { useUser } from "@/hooks/useUser";
import Link from "next/link";
import React, { use } from "react";

export default function EmployeePage({ params }: { params: Promise<{ id: number }> }) {
  const resolvedParams = use(params);
  const { user, isLoading, isError } = useUser(resolvedParams.id);

  // Role badge component
  function RoleBadge({ role }: { role: string }) {
    return (
      <span
        className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-medium ${
          role === "admin"
            ? "bg-purple-100 text-purple-800"
            : "bg-gray-100 text-gray-800"
        }`}
      >
        {role === "admin" ? "👑 Admin" : "👤 User"}
      </span>
    );
  }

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
      <header className="pb-6">
        <SecondaryButton
          name={"Back"}
          href={`/app/employees`}
          icon={"icon-[material-symbols--arrow-back-rounded]"}
        />
      </header>
      <div className="flex h-full min-h-[600px] flex-col gap-8 overflow-y-auto lg:flex-row">
        {/* LEFT SIDE - Profile Card */}
        <div className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 lg:w-2/5">
          <div className="flex flex-col items-center text-center">
            {/* Large Profile Image */}
            <div className="mb-6">
              <AccountIcon user={user} large={true} />
            </div>

            {/* Name */}
            <h1 className="mb-2 text-3xl font-bold text-gray-900">
              {user.firstname} {user.lastname}
            </h1>

            {/* Status & Role Badges */}
            <div className="mb-8 flex flex-wrap justify-center gap-3">
              <StatusBadge status={user.status} />
              <RoleBadge role={user.role} />
            </div>

            {/* Edit Button */}
            <div className="mb-6 w-full">
              <Link
                href={`/app/employees/${user.id}/edit`}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 font-medium text-white shadow-sm transition-colors hover:bg-indigo-700"
              >
                <span className="icon-[material-symbols--edit-rounded] h-4 w-4" />
                Edit Employee
              </Link>
            </div>

            {/* Contact Information */}
            <div className="w-full space-y-4 text-left">
              <div className="flex items-center justify-between border-b border-gray-100 py-3">
                <span className="font-medium text-gray-600">📧 Email</span>
                <span className="font-semibold text-gray-900">
                  {user.email}
                </span>
              </div>

              <div className="flex items-center justify-between border-b border-gray-100 py-3">
                <span className="font-medium text-gray-600">📞 Phone</span>
                <span className="font-semibold text-gray-900">
                  {user.phoneNumber}
                </span>
              </div>

              <div className="flex items-center justify-between border-b border-gray-100 py-3">
                <span className="font-medium text-gray-600">
                  🆔 Employee ID
                </span>
                <span className="font-semibold text-gray-900">#{user.id}</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - Details Card */}
        <div className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 lg:w-3/5">
          <h2 className="mb-8 text-2xl font-bold text-gray-900">
            Employee Details
          </h2>

          <div className="space-y-8">
            {/* Bio Section */}
            <div>
              <h3 className="mb-4 flex items-center text-lg font-semibold text-gray-900">
                <span className="mr-3 text-xl">📝</span>
                About
              </h3>
              <div className="rounded-xl bg-gray-50 p-6">
                {user.bio ? (
                  <p className="leading-relaxed text-gray-700">{user.bio}</p>
                ) : (
                  <p className="text-gray-500 italic">No bio available</p>
                )}
              </div>
            </div>

            {/* Skills Section */}
            <div>
              <h3 className="mb-4 flex items-center text-lg font-semibold text-gray-900">
                <span className="mr-3 text-xl">🚀</span>
                Skills & Expertise
              </h3>
              <div className="rounded-xl bg-gray-50 p-6">
                {user.skills && user.skills.length > 0 ? (
                  <SkillsGrid skills={user.skills} />
                ) : (
                  <p className="text-gray-500 italic">No skills listed</p>
                )}
              </div>
            </div>

            {/* Desk Location Button - Placeholder for future implementation */}
            <div className="pt-4">
              <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition-colors hover:bg-blue-700">
                📍 View Desk Location
              </button>
            </div>
          </div>
        </div>
      </div>
    </MainContent>
  );
}
