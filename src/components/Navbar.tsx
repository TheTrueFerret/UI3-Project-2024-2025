import Image from "next/image";
import { PrimaryButton } from "./universal/PrimaryButton";

export function Navbar() {
  return (
    <nav className="flex items-center justify-between w-full px-8 py-5 backdrop-blur-md border-b">
      {/* Logo and Brand */}
      <div className="flex items-center space-x-3">
        <div className="flex items-center justify-center w-12 h-12 p-2">
          <Image 
            src="/logo-transparent.png" 
            alt="DeskManager3000 Logo" 
            width={36} 
            height={36} 
            className="w-full h-full object-contain"
          />
        </div>
        <h1 className="text-2xl font-bold tracking-tight">
          DeskManager3000
        </h1>
      </div>

      {/* Navigation Links - Centered */}
      <div className="flex items-center space-x-4 absolute left-1/2 transform -translate-x-1/2">
        <PrimaryButton name="Home" href="/" color="indigo" />
        <PrimaryButton name="About" href="/about" color="indigo" />
      </div>
    </nav>
  );
}