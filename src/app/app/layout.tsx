'use client';

import { RouteGuard } from "@/components/RouteGuard";
import { Sidebar } from "@/components/Sidebar";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

export default function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <QueryClientProvider client={queryClient}>
      <RouteGuard requireAuth={true}>
        <div className="flex flex-row w-screen h-screen bg-neutral-50">
          <Sidebar />
          <main className="w-full h-screen">{children}</main>
        </div>
      </RouteGuard>
    </QueryClientProvider>
  );
}
