import { User } from "@/models/User";
import Link from "next/link";
import { AccountIcon } from "../universal/AccountIcon";
import { StatusBadge } from "../universal/StatusBadge";
import { DeleteButton } from "../universal/buttons/DeleteButton";
import { useContext } from "react";
import { SecurityContext } from "@/context/SecurityContext";

interface EmployeeItemProps {
  user: User;
  onDelete?: () => void;
}

export function EmployeeItem({ user, onDelete }: EmployeeItemProps) {
  const { isAdmin } = useContext(SecurityContext)

  return (
    <div className="group relative">
      <Link href={`/app/employees/${user.id}`} className="block">
        <div className="rounded-2xl border border-gray-200 bg-white hover:bg-gray-200 p-6 shadow-sm transition-all duration-150 hover:shadow-lg sm:pr-16 dark:border-zinc-800 dark:bg-black dark:hover:bg-zinc-900">
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="flex-shrink-0">
              <AccountIcon user={user} />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-start gap-3">
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                    {user.firstname} {user.lastname}
                  </h3>
                  <p className="mt-1 truncate text-sm text-neutral-600 dark:text-neutral-400">
                    {user.email}
                  </p>
                </div>

                <div className="hidden items-start sm:flex">
                  <StatusBadge status={user.status} />
                </div>
              </div>

              {/* On small screens show status below */}
              <div className="mt-3 sm:hidden">
                <StatusBadge status={user.status} />
              </div>
            </div>
          </div>
        </div>
      </Link>

      {/* Floating buttons (visible on hover/focus for larger screens; still clickable on touch/mobile) */}
      <div className="pointer-events-none absolute top-3 right-3 z-20 flex flex-col gap-2">
        {isAdmin() && onDelete ? (
          <DeleteButton
            onClick={onDelete}
            ariaLabel={`Delete ${user.firstname} ${user.lastname}`}
          />
        ) : null}
      </div>
    </div>
  );
}
