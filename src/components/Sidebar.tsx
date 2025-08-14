import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Sidebar() {
  const pathname = usePathname();

  const navigationItems = [
    {
      name: "Dashboard",
      href: "/app",
    },
    {
      name: "Departments",
      href: "/app/departments",
    },
    {
      name: "Employees",
      href: "/app/employees",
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
        <div className="flex items-center justify-center w-14 h-14">
          <Image
            src="/logo-transparent.png"
            alt="DeskManager3000 Logo"
            width={56}
            height={56}
            className="w-full h-full object-contain"
          />
        </div>
      </div>

      {/* Navigation Items */}
      <div className="flex-1 px-3 py-6 space-y-1">
        {navigationItems.map((item) => {
          {/* const Icon = item.icon; */}
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex justify-center items-center p-3 text-sm font-medium rounded-xl transition-colors duration-150 ease-in-out
              ${
                isActive(item.href)
                  ? "bg-indigo-700 text-white"
                  : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
              }
            `}
            >
              {/*<Icon className={`mr-3 h-5 w-5 ${isActive(item.href) ? "text-blue-600" : "text-gray-400"}`} />*/}
              {item.name}
            </Link>
          );
        })}
      </div>

      {/* Account Section at Bottom */}
      <div className="px-4 py-4 border-t border-gray-100">
        <Link
          href="/account"
          className={`
          flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors duration-150 ease-in-out
          ${
            isActive("/account")
              ? "bg-blue-50 text-blue-700 border-r-2 border-blue-600"
              : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
          }
        `}
        >
          {/* <User className={`mr-3 h-5 w-5 ${isActive("/account") ? "text-blue-600" : "text-gray-400"}`} /> */}
          Account
        </Link>
      </div>
    </nav>
  );
}
