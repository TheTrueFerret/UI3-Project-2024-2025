import Link from "next/link";
import { AccountIcon } from "../universal/AccountIcon";
import { RoleBadge } from "../universal/RoleBadge";
import { User } from "@/models/User";

interface AccountProps {
  user: User | undefined | null;
}

export function Account({ user }: AccountProps) {
  return (
    <div className="flex w-full flex-col items-center px-2 sm:px-0">
      {user && (
        <Link
          href={`/app/employees/${user.id}`}
          className="group flex w-full flex-col items-center justify-center gap-2 rounded-2xl p-3 hover:bg-gray-100 sm:w-auto"
        >
          <div className="flex-shrink-0">
            <AccountIcon user={user} />
          </div>

          <div className="w-full min-w-0 text-center">
            <h2 className="truncate text-sm font-bold text-gray-700 group-hover:text-gray-900 dark:text-gray-200">
              {user.firstname} {user.lastname}
            </h2>
          </div>

          <div className="min-w-0 flex-shrink-0 truncate">
            <RoleBadge user={user} />
          </div>
        </Link>
      )}
    </div>
  );
}
