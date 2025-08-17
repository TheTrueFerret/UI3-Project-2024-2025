"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

export default function AuthLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="">
      <QueryClientProvider client={queryClient}>
        <main className="flex h-screen w-screen flex-col items-center justify-center">
          {children}
        </main>
      </QueryClientProvider>
    </div>
  );
}
