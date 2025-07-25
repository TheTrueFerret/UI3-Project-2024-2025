import Image from "next/image";
import { PrimaryButton } from "@/components/universal/PrimaryButton";

export default function HomePage() {
  return (
    <section className="w-screen h-screen flex flex-col justify-center items-center px-6">
      <div className="max-w-4xl mx-auto text-center">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="w-24 h-24 p-4 bg-white rounded-3xl shadow-lg">
            <Image
              src="/logo-transparent.png"
              alt="DeskManager3000 Logo"
              width={64}
              height={64}
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* Main Heading */}
        <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
          Desk<span className="text-indigo-600">Manager</span>3000
        </h1>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
          <PrimaryButton name="Get Started" href="/login" color="indigo" />
        </div>
      </div>
    </section>
  );
}