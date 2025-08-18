import { PrimaryButton } from "@/components/universal/buttons/PrimaryButton";
import Image from "next/image";

export default function HomePage() {
  return (
    <section className="flex h-screen w-screen flex-col items-center justify-center px-6">
      <div className="mx-auto max-w-4xl text-center">
        {/* Logo */}
        <div className="mb-8 flex justify-center">
          <div className="h-24 w-24 rounded-3xl bg-white p-4 shadow-lg">
            <Image
              src="/logo-transparent.png"
              alt="DeskManager3000 Logo"
              width={64}
              height={64}
              className="h-full w-full object-contain"
            />
          </div>
        </div>

        {/* Main Heading */}
        <h1 className="mb-6 text-6xl leading-tight font-bold md:text-7xl">
          Desk<span className="text-indigo-600">Manager</span>3000
        </h1>

        {/* CTA Buttons */}
        <div className="mb-16 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <PrimaryButton name="Get Started" href="/login" color="indigo" />
        </div>
      </div>
    </section>
  );
}
