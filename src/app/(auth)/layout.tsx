export default function AuthLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="">
      <main className="h-screen w-screen flex flex-col justify-center items-center">{children}</main>
    </div>
  );
}
