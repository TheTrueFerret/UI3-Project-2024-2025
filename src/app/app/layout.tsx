"use client";

import { RouteGuard } from "@/components/RouteGuard";
import { Sidebar } from "@/components/navigation/Sidebar";
import { ThemeContextProvider } from "@/context/ThemeContextProvider";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

export default function AppLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeContextProvider>
        <RouteGuard requireAuth={true}>
          <div className="flex h-screen w-screen flex-row bg-neutral-50 text-black dark:bg-zinc-950 dark:text-white">
            <Sidebar />
            <main className="h-screen w-full">{children}</main>
          </div>
        </RouteGuard>
      </ThemeContextProvider>
    </QueryClientProvider>
  );
}
