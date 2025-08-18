import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/navigation/Navbar";

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="h-full w-full">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
