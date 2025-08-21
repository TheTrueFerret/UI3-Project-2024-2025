"use client";

import Image from "next/image";
import { User } from "@/models/User";
import { AccountIcon } from "./universal/AccountIcon";
import { RoleBadge } from "./universal/RoleBadge";

interface ExistingUserProps {
  user: User;
  onClick: () => void;
}

export function ExistingUser({ user, onClick }: ExistingUserProps) {
  return (
    <div
      onClick={onClick}
      className="flex cursor-pointer flex-row items-center gap-6 rounded-2xl border border-gray-200 bg-white p-6 transition-all hover:bg-gray-100 dark:border-zinc-800 dark:bg-black hover:dark:bg-zinc-900"
    >
      <AccountIcon user={user} />
      <div className="flex flex-col gap-2">
        <p className="font-medium">
          {user.firstname} {user.lastname}
        </p>
        <p className="text-sm text-neutral-600">{user.email}</p>
        <div>
          <RoleBadge user={user} />
        </div>
      </div>
    </div>
  );
}
