import { User } from "@/models/User";
import Link from "next/link";
import { AccountIcon } from "../universal/AccountIcon";

interface EmployeeItemProps {
  user: User;
}

export function EmployeeItem({ user }: EmployeeItemProps) {
  return (
    <Link href={`/app/employees/${user.id}`} className="h-32 w-full">
      <div className="rounded-2xl bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-lg">
        <div className="flex flex-row items-center gap-6">
          <AccountIcon user={user} />
          <h3 className="truncate text-lg font-semibold text-neutral-900">
            {user.firstname} {user.lastname}
          </h3>
          <p className="text-sm text-neutral-600">{user.email}</p>
        </div>
      </div>
    </Link>
  );
}
