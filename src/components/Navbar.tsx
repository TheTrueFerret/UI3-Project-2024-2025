import Image from "next/image";
import Link from "next/link";

export function Navbar() {
  return (
    <div className="flex items-center justify-between m-4">
      <nav className="flex items-center justify-between w-full px-6 py-5 shadow-xl rounded-3xl">
        {/* Logo and Brand */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-14 h-14">
            <Image
              src="/logo-transparent.png"
              alt="DeskManager3000 Logo"
              width={56}
              height={56}
              className="w-full h-full object-contain"
            />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">DeskManager3000</h1>
        </div>

        {/* Navigation Links - Centered */}
        <div className="flex items-center space-x-2 absolute left-1/2 transform -translate-x-1/2">
          <Link 
            href="/" 
            className="cursor-pointer flex items-center justify-center px-10 py-4 text-2xl font-bold text-neutral-700 hover:text-neutral-900 hover:bg-neutral-100 rounded-xl transition-colors duration-200"
          >
            Home
          </Link>
          <Link 
            href="/about" 
            className="cursor-pointer flex items-center justify-center px-10 py-4 text-2xl font-bold text-neutral-700 hover:text-neutral-900 hover:bg-neutral-100 rounded-xl transition-colors duration-200"
          >
            About
          </Link>
        </div>
      </nav>
    </div>
  );
}