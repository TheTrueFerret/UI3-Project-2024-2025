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
    <nav className="h-full w-24 sm:w-32 sm:py-4 bg-white text-sm font-semibold border-r border-gray-200 flex flex-col">
      {/* Account Section */}
      <Account />

      {/* Navigation Items */}
      <div className="flex-1 flex flex-col sm:gap-4 sm:px-3 sm:py-6 space-y-1 border-t border-gray-100">
        {navigationItems.map((item) => {
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex flex-col justify-center items-center p-3 sm:rounded-xl transition-colors duration-150 ease-in-out
              ${
                isActive(item.href)
                  ? "bg-indigo-600 hover:bg-indigo-700 text-white"
                  : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
              }
            `}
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
      <div className="flex flex-col mb-8 sm:gap-6 sm:px-4 sm:py-4 border-t border-gray-100">
        <Link
          href="/settings"
          className={`
          w-full flex items-center p-3 rounded-2xl 
          transition-colors duration-150 ease-in-out
          text-gray-700 hover:bg-gray-100 hover:text-gray-900
        `}
        >
          Settings
        </Link>
        <button
          onClick={() => logout()}
          className={`
          w-full flex items-center p-3 rounded-2xl 
          transition-colors duration-150 ease-in-out cursor-pointer 
          text-gray-700 hover:bg-gray-100 hover:text-gray-900
        `}
        >
          Logout
        </button>
        <Link
          href="/"
          className={`
          w-full flex items-center p-3 rounded-2xl 
          transition-colors duration-150 ease-in-out
          text-gray-700 hover:bg-gray-100 hover:text-gray-900
        `}
        >
          Exit
        </Link>
      </div>
    </nav>
  );
}
