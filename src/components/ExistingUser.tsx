"use client";

import Image from "next/image";
import { User } from "@/models/User";
import { AccountIcon } from "./universal/AccountIcon";

interface ExistingUserProps {
  user: User;
  onClick: () => void;
}

export function ExistingUser({ user, onClick }: ExistingUserProps) {
  const initials =
    `${user.firstname?.[0] || ""}${user.lastname?.[0] || ""}`.toUpperCase();

  return (
    <div
      onClick={onClick}
      className="flex cursor-pointer flex-row items-center gap-6 rounded-2xl p-8 shadow-lg transition hover:shadow-xl"
    >
      {user.profilePicture ? (
        <Image
          src={user.profilePicture}
          alt={`${user.firstname} ${user.lastname}`}
          width={40}
          height={40}
          className="rounded-full object-cover"
        />
      ) : (
        <AccountIcon user={user} />
      )}
      <div className="flex flex-col">
        <p className="font-medium">
          {user.firstname} {user.lastname}
        </p>
        <p className="text-sm text-neutral-600">{user.email}</p>
      </div>
    </div>
  );
}
