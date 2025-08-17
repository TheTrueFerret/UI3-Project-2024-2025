import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Account } from "./Account";
import { useContext } from "react";
import { SecurityContext } from "@/context/SecurityContext";

export function Sidebar() {
  const pathname = usePathname();
  const { logout } = useContext(SecurityContext);

  const navigationItems = [
    {
      name: "Dashboard",
      href: "/app",
      icon: "icon-[material-symbols--dashboard-rounded]",
    },
    {
      name: "Departments",
      href: "/app/departments",
      icon: "icon-[material-symbols--apartment-rounded]",
    },
    {
      name: "Employees",
      href: "/app/employees",
      icon: "icon-[material-symbols--groups-rounded]",
    },
  ];

  const isActive = (href: string) => {
    if (href === "/app") {
      return pathname === "/app";
    }
    return pathname.startsWith(href);
  };

  return (
    <nav className="flex h-full w-24 flex-col border-r border-gray-200 bg-white text-sm font-semibold sm:w-32 sm:py-4 dark:border-neutral-800 dark:bg-black">
      {/* Account Section */}
      <Account />

      {/* Navigation Items */}
      <div className="flex flex-1 flex-col space-y-1 border-t border-gray-200 sm:gap-4 sm:px-3 sm:py-6 dark:border-zinc-800">
        {navigationItems.map((item) => {
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex flex-col items-center justify-center p-3 transition-colors duration-150 ease-in-out sm:rounded-xl ${
                isActive(item.href)
                  ? "bg-indigo-600 text-white hover:bg-indigo-700"
                  : "text-gray-700 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300"
              } `}
            >
              <span
                className={`${item.icon} h-5 w-5`}
                style={{ width: "48px", height: "48px" }}
              />
              <p>{item.name}</p>
            </Link>
          );
        })}
      </div>

      {/* Settings Section */}
      <div className="mb-8 flex flex-col border-t border-gray-100 sm:gap-6 sm:px-4 sm:py-4 dark:border-zinc-800">
        <Link
          href="/app/settings"
          className={`flex w-full items-center rounded-2xl p-3 text-gray-700 transition-colors duration-150 ease-in-out hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300`}
        >
          Settings
        </Link>
        <button
          onClick={() => logout()}
          className={`flex w-full cursor-pointer items-center rounded-2xl p-3 text-gray-700 transition-colors duration-150 ease-in-out hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300`}
        >
          Logout
        </button>
        <Link
          href="/"
          className={`flex w-full items-center rounded-2xl p-3 text-gray-700 transition-colors duration-150 ease-in-out hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300`}
        >
          Exit
        </Link>
      </div>
    </nav>
  );
}
