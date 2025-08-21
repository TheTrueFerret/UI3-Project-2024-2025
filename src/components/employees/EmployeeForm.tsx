"use client";

import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { userSchema, UserFormData } from "@/schema/UserSchema";
import { SecondaryButton } from "@/components/universal/buttons/SecondaryButton";
import { PrimaryButton } from "../universal/buttons/PrimaryButton";

type Props = {
  defaultValues?: UserFormData;
  onSubmit: (data: UserFormData) => Promise<void> | void;
  onCancel?: () => void;
  submitLabel?: string;
};

export function EmployeeForm({
  defaultValues,
  onSubmit,
  onCancel,
  submitLabel = "Save",
}: Props) {
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
    setValue,
    getValues,
  } = useForm<UserFormData>({
    resolver: zodResolver(userSchema),
    defaultValues: defaultValues ?? {
      firstname: "",
      lastname: "",
      email: "",
      phoneNumber: "",
      bio: "",
      role: "user",
      skills: [],
      status: "office",
      profilePicture: "",
    },
  });

  const [newSkill, setNewSkill] = useState("");
  const skills = watch("skills");
  const bio = watch("bio");

  const addSkill = () => {
    const val = newSkill.trim();
    if (!val) return;
    const current = getValues("skills") || [];
    if (!current.includes(val)) {
      setValue("skills", [...current, val]);
    }
    setNewSkill("");
  };

  const removeSkill = (skillToRemove: string) => {
    const current = getValues("skills") || [];
    setValue(
      "skills",
      current.filter((s: string) => s !== skillToRemove),
    );
  };

  async function submit(data: UserFormData) {
    await onSubmit(data);
  }

  return (
    <form onSubmit={handleSubmit(submit)}>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-zinc-400">
            First Name <span className="text-rose-600">*</span>
          </label>
          <Controller
            control={control}
            name="firstname"
            render={({ field }) => (
              <input
                {...field}
                type="text"
                className={`w-full appearance-none rounded-xl border-2 px-3 py-2 focus:border-indigo-600 focus:outline-indigo-600 focus:outline-none ${
                  errors.firstname
                    ? "border-red-500"
                    : "border-gray-300 dark:border-zinc-600"
                }`}
                placeholder="Enter first name"
              />
            )}
          />
          {errors.firstname && (
            <p className="mt-1 text-sm text-red-500">
              {String(errors.firstname.message)}
            </p>
          )}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-zinc-400">
            Last Name <span className="text-rose-600">*</span>
          </label>
          <Controller
            control={control}
            name="lastname"
            render={({ field }) => (
              <input
                {...field}
                type="text"
                className={`w-full appearance-none rounded-xl border-2 px-3 py-2 focus:border-indigo-600 focus:outline-indigo-600 focus:outline-none ${
                  errors.lastname
                    ? "border-red-500"
                    : "border-gray-300 dark:border-zinc-600"
                }`}
                placeholder="Enter last name"
              />
            )}
          />
          {errors.lastname && (
            <p className="mt-1 text-sm text-red-500">
              {String(errors.lastname.message)}
            </p>
          )}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-zinc-400">
            Email Address <span className="text-rose-600">*</span>
          </label>
          <Controller
            control={control}
            name="email"
            render={({ field }) => (
              <input
                {...field}
                type="email"
                className={`w-full appearance-none rounded-xl border-2 px-3 py-2 focus:border-indigo-600 focus:outline-indigo-600 focus:outline-none ${
                  errors.email
                    ? "border-red-500"
                    : "border-gray-300 dark:border-zinc-600"
                }`}
                placeholder="Enter email address"
              />
            )}
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-500">
              {String(errors.email.message)}
            </p>
          )}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-zinc-400">
            Phone Number
          </label>
          <Controller
            control={control}
            name="phoneNumber"
            render={({ field }) => (
              <input
                {...field}
                type="tel"
                className={`w-full appearance-none rounded-xl border-2 px-3 py-2 focus:border-indigo-600 focus:outline-indigo-600 focus:outline-none ${
                  errors.phoneNumber
                    ? "border-red-500"
                    : "border-gray-300 dark:border-zinc-600"
                }`}
                placeholder="Enter phone number"
              />
            )}
          />
          {errors.phoneNumber && (
            <p className="mt-1 text-sm text-red-500">
              {String(errors.phoneNumber.message)}
            </p>
          )}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-zinc-400">
            Status
          </label>
          <Controller
            control={control}
            name="status"
            render={({ field }) => (
              <select
                {...field}
                className="w-full appearance-none rounded-xl border-2 border-gray-300 px-3 py-2 focus:border-indigo-600 focus:outline-indigo-600 focus:outline-none dark:border-zinc-600 dark:bg-black"
              >
                <option value="office">In Office</option>
                <option value="remote">Remote</option>
                <option value="vacation">On Vacation</option>
                <option value="sick">Sick Leave</option>
              </select>
            )}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-zinc-400">
            Role
          </label>
          <Controller
            control={control}
            name="role"
            render={({ field }) => (
              <select
                {...field}
                className="w-full appearance-none rounded-xl border-2 border-gray-300 px-3 py-2 focus:border-indigo-600 focus:outline-indigo-600 focus:outline-none dark:border-zinc-600 dark:bg-black"
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            )}
          />
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-zinc-400">
          Profile Picture
        </label>
        <Controller
          control={control}
          name="profilePicture"
          render={({ field }) => (
            <input
              {...field}
              type="text"
              className={`w-full appearance-none rounded-xl border-2 px-3 py-2 focus:border-indigo-600 focus:outline-indigo-600 focus:outline-none ${
                errors.profilePicture
                  ? "border-red-500"
                  : "border-gray-300 dark:border-zinc-600"
              }`}
              placeholder="https://example.com/profile.jpg"
            />
          )}
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-zinc-400">
          Bio
        </label>
        <Controller
          control={control}
          name="bio"
          render={({ field }) => (
            <textarea
              {...field}
              rows={4}
              className={`w-full appearance-none rounded-xl border-2 px-3 py-2 focus:border-indigo-600 focus:outline-indigo-600 focus:outline-none ${
                errors.bio
                  ? "border-red-500"
                  : "border-gray-300 dark:border-zinc-600"
              }`}
              placeholder="Enter employee bio..."
            />
          )}
        />
        {errors.bio && (
          <p className="mt-1 text-sm text-red-500">
            {String(errors.bio.message)}
          </p>
        )}
        <p className="mt-1 text-sm text-gray-500">
          {(bio || "").length}/500 characters
        </p>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-zinc-400">
          Skills & Expertise
        </label>

        <div className="mb-3 flex gap-2">
          <input
            type="text"
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            onKeyDown={(e) =>
              e.key === "Enter" && (e.preventDefault(), addSkill())
            }
            className="w-full appearance-none rounded-xl border-2 border-gray-300 px-3 py-2 focus:border-indigo-600 focus:outline-indigo-600 focus:outline-none dark:border-zinc-600 dark:bg-black"
            placeholder="Add a skill..."
          />
          <PrimaryButton name="Add" type="button" onClick={addSkill} />
        </div>

        {skills && skills.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, idx) => (
              <span
                key={idx}
                className="rounded-xl border-2 border-indigo-600 px-3 py-2 dark:bg-black"
              >
                {skill}
                <button
                  type="button"
                  onClick={() => removeSkill(skill)}
                  className="hover:text-indigo-70 text-md ml-2 cursor-pointer text-rose-600"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center justify-end gap-4 pt-4">
        <SecondaryButton
        name="Cancel"
        onClick={onCancel}
        />
        <PrimaryButton
          name={isSubmitting ? "Saving..." : submitLabel}
          type="submit"
        />
      </div>
    </form>
  );
}
