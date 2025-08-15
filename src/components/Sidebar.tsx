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
    <nav className="h-full w-32 py-4 bg-white border-r border-gray-200 flex flex-col">
      {/* Logo/Brand Section */}
      <div className="flex items-center w-full justify-center">
        <Link className="flex items-center justify-center w-20 h-20" href={"/"}>
          <Image
            src="/logo-transparent.png"
            alt="DeskManager3000 Logo"
            width={80}
            height={80}
            className="w-20 h-20"
          />
        </Link>
      </div>

      {/* Account Section */}
      <div className="mt-4 py-4 border-t border-gray-100">
        <Account />
      </div>

      {/* Navigation Items */}
      <div className="flex-1 flex flex-col gap-4 px-3 py-6 space-y-1">
        {navigationItems.map((item) => {
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex flex-col justify-center items-center p-3 text-sm font-semibold rounded-xl transition-colors duration-150 ease-in-out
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
      <div className="px-4 py-4 border-t border-gray-100">
        <Link
          href="/settings"
          className={`
          flex items-center px-3 py-2.5 text-sm font-medium rounded-lg 
          transition-colors duration-150 ease-in-out
          text-gray-700 hover:bg-gray-50 hover:text-gray-900
        `}
        >
          Settings
        </Link>
        <button
          onClick={() => logout()}
          className={`
          flex items-center px-3 py-2.5 text-sm font-medium rounded-lg 
          transition-colors duration-150 ease-in-out cursor-pointer 
          text-gray-700 hover:bg-gray-50 hover:text-gray-900
        `}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
