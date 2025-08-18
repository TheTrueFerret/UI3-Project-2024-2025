import Image from "next/image";
import Link from "next/link";

export function Navbar() {
  return (
    <div className="m-4 flex items-center justify-between">
      <nav className="flex w-full items-center justify-between rounded-3xl px-6 py-5 shadow-xl">
        {/* Logo and Brand */}
        <div className="flex items-center space-x-3">
          <div className="flex h-14 w-14 items-center justify-center">
            <Image
              src="/logo-transparent.png"
              alt="DeskManager3000 Logo"
              width={56}
              height={56}
              className="h-full w-full object-contain"
            />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">DeskManager3000</h1>
        </div>

        {/* Navigation Links - Centered */}
        <div className="absolute left-1/2 flex -translate-x-1/2 transform items-center space-x-2">
          <Link
            href="/"
            className="flex cursor-pointer items-center justify-center rounded-xl px-10 py-4 text-2xl font-bold text-neutral-700 transition-colors duration-200 hover:bg-neutral-100 hover:text-neutral-900"
          >
            Home
          </Link>
          <Link
            href="/about"
            className="flex cursor-pointer items-center justify-center rounded-xl px-10 py-4 text-2xl font-bold text-neutral-700 transition-colors duration-200 hover:bg-neutral-100 hover:text-neutral-900"
          >
            About
          </Link>
        </div>
      </nav>
    </div>
  );
}
