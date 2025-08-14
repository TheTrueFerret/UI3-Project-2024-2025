"use client";

import Image from "next/image";
import { User } from "@/models/User";

interface ExistingUserProps {
  user: User;
  onClick: () => void;
}

export function ExistingUser({ user, onClick }: ExistingUserProps) {
  const initials = `${user.firstname?.[0] || ""}${user.lastname?.[0] || ""}`.toUpperCase();

  return (
    <div
      onClick={onClick}
      className="cursor-pointer flex flex-row items-center gap-4 p-6 shadow-lg rounded-2xl hover:shadow-xl transition"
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
        <div className="w-10 h-10 rounded-full bg-neutral-300 flex items-center justify-center text-white font-semibold">
          {initials}
        </div>
      )}
      <div className="flex flex-col">
        <p className="font-medium">{user.firstname} {user.lastname}</p>
        <p className="text-sm text-neutral-600">{user.email}</p>
      </div>
    </div>
  );
}