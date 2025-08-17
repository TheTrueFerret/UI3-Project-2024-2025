import { useContext } from "react";
import { AccountIcon } from "./universal/AccountIcon";
import { SecurityContext } from "@/context/SecurityContext";
import Link from "next/link";

export function Account() {
  const { user } = useContext(SecurityContext);

  return (
    <div className="flex flex-col justify-center px-2 py-6">
      {user && (
        <Link
          href={`/app/employees/${user.id}`}
          className="group flex flex-col items-center justify-center gap-2 rounded-2xl p-3 hover:bg-gray-100"
        >
          <AccountIcon user={user} />

          <div className="w-full min-w-0 text-center">
            <h2 className="truncate text-sm font-bold text-gray-700 group-hover:text-gray-900">
              {user.firstname} {user.lastname}
            </h2>
          </div>
        </Link>
      )}

      {!user && <div className="text-sm text-gray-500">No user logged in</div>}
    </div>
  );
}
