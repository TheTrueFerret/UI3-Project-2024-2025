import { useContext } from "react";
import { AccountIcon } from "./universal/AccountIcon";
import { SecurityContext } from "@/context/SecurityContext";
import Link from "next/link";



export function Account() {
  const { user } = useContext(SecurityContext);

  return (
    <div className="flex flex-col justify-center px-2 py-6">
      {user && (
        <Link href={`/app/employees/${user.id}`} className="flex flex-col items-center justify-center p-3 rounded-2xl gap-2 group hover:bg-gray-100">
          <AccountIcon user={user} />
          
          <div className="text-center min-w-0 w-full">
            <h2 className="text-sm font-bold text-gray-700 group-hover:text-gray-900 truncate">
              {user.firstname} {user.lastname}
            </h2>
          </div>
        </Link>
      )}
      
      {!user && (
        <div className="text-sm text-gray-500">
          No user logged in
        </div>
      )}
    </div>
  );
}