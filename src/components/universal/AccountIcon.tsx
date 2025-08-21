import { User } from "@/models/User";
import { useState, useEffect } from "react";
import Image from 'next/image'; // Import Image from next/image

interface AccountIconProps {
  user: User;
  large?: boolean;
}

export function AccountIcon({ user, large }: AccountIconProps) {

  const getInitials = (firstName?: string, lastName?: string) => {
    if (!firstName && !lastName) return "U";
    const first = firstName?.charAt(0).toUpperCase() || "";
    const last = lastName?.charAt(0).toUpperCase() || "";
    return first + last;
  };

  const sizeClasses = large ? "h-32 w-32 text-5xl" : "h-14 w-14 text-xl";

  return (
    <div
      className={`${sizeClasses} flex items-center justify-center overflow-hidden rounded-full bg-indigo-600 font-semibold text-white transition-all duration-200 hover:shadow-lg focus:ring-2 focus:ring-offset-2 focus:outline-none`}
      title={`View ${user.firstname} ${user.lastname}'s profile`}
      aria-label={`${user.firstname} ${user.lastname} profile`}
    >
      {user.profilePicture ? (
        <Image
          src={`/${user.profilePicture}`}
          alt={`${user.firstname} ${user.lastname} profile`}
          className="h-full w-full rounded-full object-cover"
          width={large ? 128 : 56}
          height={large ? 128 : 56}
        />
      ) : (
        getInitials(user.firstname, user.lastname)
      )}
    </div>
  );
}
