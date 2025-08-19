import { useContext } from "react";
import { SecurityContext } from "@/context/SecurityContext";
import Link from "next/link";
import { AccountIcon } from "../universal/AccountIcon";
import { StatusBadge } from "../universal/StatusBadge";
import { RoleBadge } from "../universal/RoleBadge";

export function Account() {
  const { user } = useContext(SecurityContext);

  return (
    <div className="flex w-full flex-col items-center px-2 py-6 sm:px-0">
      {user && (
        <Link
          href={`/app/employees/${user.id}`}
          className="group flex w-full flex-col items-center justify-center gap-2 rounded-2xl p-3 hover:bg-gray-100 sm:w-auto"
        >
          <div className="flex-shrink-0">
            <AccountIcon user={user} />
          </div>

          <div className="w-full min-w-0 text-center">
            <h2 className="truncate text-sm font-bold text-gray-700 dark:text-gray-200 group-hover:text-gray-900">
              {user.firstname} {user.lastname}
            </h2>
          </div>
          <div className="flex-shrink-0 min-w-0 truncate">
            <RoleBadge user={user} />
          </div>
        </Link>
      )}
    </div>
  );
}
