import { useContext } from "react";
import { AccountIcon } from "./universal/AccountIcon";
import { SecurityContext } from "@/context/SecurityContext";
import Link from "next/link";



export function Account() {
  const { user } = useContext(SecurityContext);

  return (
    <div>
      {user && (
        <Link href={`/app/employees/${user.id}`} className="flex flex-col items-center justify-center px-3 py-3 gap-2">
          <AccountIcon user={user} />
          
          <div>
            <h2 className="text-sm font-semibold text-gray-700">
              {user.firstname} {user.lastname}
            </h2>
          </div>
        </Link>
      )}
      
      {!user && (
        <div className="text-gray-500">
          No user logged in
        </div>
      )}
    </div>
  );
}