"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

export default function AuthLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <QueryClientProvider client={queryClient}>
      <main className="flex h-screen w-screen flex-col items-center justify-center bg-gray-50 text-black dark:bg-zinc-950 dark:text-white">
        {children}
      </main>
    </QueryClientProvider>
  );
}
