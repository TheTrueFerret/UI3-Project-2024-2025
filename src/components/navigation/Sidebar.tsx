import Link from "next/link";
import { usePathname } from "next/navigation";
import { useContext, useState } from "react";
import { SecurityContext } from "@/context/SecurityContext";
import { Account } from "../universal/Account";

export function Sidebar() {
  const pathname = usePathname();
  const { logout } = useContext(SecurityContext);
  const [isOpen, setIsOpen] = useState(false);
  const { user } = useContext(SecurityContext);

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
    {
      name: "Settings",
      href: "/app/settings",
      icon: "icon-[material-symbols--settings-rounded]",
    },
  ];

  const isActive = (href: string) => {
    if (href === "/app") {
      return pathname === "/app";
    }
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Mobile hamburger toggle */}
      <button
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((s) => !s)}
        className="fixed bottom-4 left-4 z-50 inline-flex items-center justify-center rounded-2xl border bg-white p-4 text-gray-700 shadow sm:hidden dark:border-neutral-800 dark:bg-black dark:text-gray-200"
      >
        {/* Hamburger / Close icon */}
        {isOpen ? (
          <span className="icon-[material-symbols--close-rounded] h-10 w-10" />
        ) : (
          <span className="icon-[material-symbols--dehaze-rounded] h-10 w-10" />

        )}
      </button>

      {/* Backdrop when open (mobile only) */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 sm:hidden"
          onClick={() => setIsOpen(false)}
          aria-hidden
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-full w-64 transform flex-col border-r border-gray-200 bg-white text-xs font-semibold transition-transform duration-200 ease-in-out sm:static sm:w-32 sm:translate-x-0 sm:py-4 sm:text-sm dark:border-neutral-800 dark:bg-black overflow-hidden ${
          isOpen ? "translate-x-0" : "-translate-x-full sm:translate-x-0"
        }`}
      >
        {/* Account Section */}
        <div className="flex items-center justify-between px-3 py-3 sm:px-4 sm:py-2">
          <Account user={user} />
          {/* Close button inside sidebar (mobile only) */}
          <button
            onClick={() => setIsOpen(false)}
            className="inline-flex items-center justify-center rounded-2xl p-2 text-gray-700 hover:bg-gray-100 sm:hidden dark:text-gray-300 dark:hover:bg-zinc-900"
            aria-label="Close menu"
          >
          <span className="icon-[material-symbols--close-rounded] h-10 w-10" />
          </button>
        </div>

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
                }`}
                onClick={() =>
                  setIsOpen(false)
                } /* close on navigation (mobile) */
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
          <button
            onClick={() => {
              logout();
              setIsOpen(false);
            }}
            className={`flex w-full cursor-pointer items-center rounded-2xl p-3 text-gray-700 transition-colors duration-150 ease-in-out hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300`}
          >
            Logout
          </button>
          <Link
            href="/"
            className={`flex w-full items-center rounded-2xl p-3 text-gray-700 transition-colors duration-150 ease-in-out hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300`}
            onClick={() => setIsOpen(false)}
          >
            Exit
          </Link>
        </div>
      </aside>
    </>
  );
}
