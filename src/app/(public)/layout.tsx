import { Navbar } from "@/components/navigation/Navbar";

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="h-screen w-screen">
      <main>{children}</main>
    </div>
  );
}
