'use client';

import { AccountIcon } from "@/components/universal/AccountIcon";
import { useUser } from "@/hooks/useUser";
import React from "react";

export default function EmployeePage({ params }: { params: { id: number } }) {
  const { user, isLoading, isError } = useUser(params.id);

  // Status badge component
  function StatusBadge({ status }: { status: string }) {
    const statusConfig = {
      office: {
        bg: "bg-green-100",
        text: "text-green-800",
        label: "In Office",
      },
      remote: { bg: "bg-blue-100", text: "text-blue-800", label: "Remote" },
      vacation: {
        bg: "bg-orange-100",
        text: "text-orange-800",
        label: "On Vacation",
      },
      sick: { bg: "bg-red-100", text: "text-red-800", label: "Sick Leave" },
    };

    const config = statusConfig[status as keyof typeof statusConfig];

    return (
      <span
        className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${config.bg} ${config.text}`}
      >
        <span
          className={`w-2 h-2 rounded-full mr-2 ${
            status === "office"
              ? "bg-green-500"
              : status === "remote"
              ? "bg-blue-500"
              : status === "vacation"
              ? "bg-orange-500"
              : "bg-red-500"
          }`}
        ></span>
        {config.label}
      </span>
    );
  }

  // Role badge component
  function RoleBadge({ role }: { role: string }) {
    return (
      <span
        className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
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
            className="inline-flex items-center px-3 py-1 rounded-lg text-sm font-medium bg-indigo-50 text-indigo-700 border border-indigo-200"
          >
            {skill}
          </span>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen p-2 lg:p-32 bg-neutral-50 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto h-full flex flex-col">
        {isLoading ? (
          <div>{/* TODO loading state component */}</div>
        ) : isError || user == null ? (
          <div className="p-6 bg-white shadow-xl rounded-2xl text-red-600">
            Unable to load departments. Try refreshing.
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row h-full overflow-y-auto lg:overflow-y-hidden gap-8 min-h-[600px]">
            {/* LEFT SIDE - Profile Card */}
            <div className="lg:w-2/5 bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 flex flex-col">
              <div className="flex flex-col items-center text-center">
                {/* Large Profile Image */}
                <div className="mb-6">
                  <AccountIcon user={user} />
                </div>

                {/* Name */}
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {user.firstname} {user.lastname}
                </h1>

                {/* Status & Role Badges */}
                <div className="flex flex-wrap gap-3 justify-center mb-8">
                  <StatusBadge status={user.status} />
                  <RoleBadge role={user.role} />
                </div>

                {/* Contact Information */}
                <div className="w-full space-y-4 text-left">
                  <div className="flex items-center justify-between py-3 border-b border-gray-100">
                    <span className="text-gray-600 font-medium">📧 Email</span>
                    <span className="text-gray-900 font-semibold">
                      {user.email}
                    </span>
                  </div>

                  <div className="flex items-center justify-between py-3 border-b border-gray-100">
                    <span className="text-gray-600 font-medium">📞 Phone</span>
                    <span className="text-gray-900 font-semibold">
                      {user.phoneNumber}
                    </span>
                  </div>

                  <div className="flex items-center justify-between py-3 border-b border-gray-100">
                    <span className="text-gray-600 font-medium">
                      🆔 Employee ID
                    </span>
                    <span className="text-gray-900 font-semibold">
                      #{user.id}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE - Details Card */}
            <div className="lg:w-3/5 bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 flex flex-col">
              <h2 className="text-2xl font-bold text-gray-900 mb-8">
                Employee Details
              </h2>

              <div className="space-y-8">
                {/* Bio Section */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <span className="text-xl mr-3">📝</span>
                    About
                  </h3>
                  <div className="bg-gray-50 rounded-xl p-6">
                    {user.bio ? (
                      <p className="text-gray-700 leading-relaxed">
                        {user.bio}
                      </p>
                    ) : (
                      <p className="text-gray-500 italic">No bio available</p>
                    )}
                  </div>
                </div>

                {/* Skills Section */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <span className="text-xl mr-3">🚀</span>
                    Skills & Expertise
                  </h3>
                  <div className="bg-gray-50 rounded-xl p-6">
                    {user.skills && user.skills.length > 0 ? (
                      <SkillsGrid skills={user.skills} />
                    ) : (
                      <p className="text-gray-500 italic">No skills listed</p>
                    )}
                  </div>
                </div>
                
                {/* Desk Location Button - Placeholder for future implementation */}
                <div className="pt-4">
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2">
                    📍 View Desk Location
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
