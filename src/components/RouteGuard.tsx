"use client";

import { SecurityContext } from "@/context/SecurityContext";
import { usePathname, useRouter } from "next/navigation";
import { useContext, useEffect } from "react";
import { LoadingIcon } from "./universal/LoadingIcon";

interface RouteGuardProps {
  children: React.ReactNode;
  requireAuth?: boolean;
  requiredRoles?: string[];
  requiredPermissions?: string[];
  redirectTo?: string;
}

export function RouteGuard({
  children,
  requireAuth = false,
  requiredRoles = [],
  requiredPermissions = [],
  redirectTo = "/login",
}: RouteGuardProps) {
  const { user, isAuthenticated, initializing } = useContext(SecurityContext);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (initializing) return;

    // If route requires auth and no user -> redirect to login
    if (requireAuth && !isAuthenticated()) {
      const to = `${redirectTo}?redirect=${encodeURIComponent(
        pathname || "/",
      )}`;
      router.push(to);
      return;
    }
  }, [
    user,
    pathname,
    requireAuth,
    requiredRoles,
    redirectTo,
    router,
    isAuthenticated,
    initializing,
  ]);

  // Show loading or nothing while redirecting
  if (requireAuth && !isAuthenticated()) {
    return <LoadingIcon />;
  }



  return <>{children}</>;
}
