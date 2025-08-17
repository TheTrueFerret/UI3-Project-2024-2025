"use client";

import { SecurityContext } from "@/context/SecurityContext";
import { usePathname, useRouter } from "next/navigation";
import { useContext, useEffect } from "react";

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
  const { user, isAuthenticated, hasRole, initializing } =
    useContext(SecurityContext);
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
    hasRole,
    isAuthenticated,
    initializing,
  ]);

  // Show loading or nothing while redirecting
  if (requireAuth && !isAuthenticated()) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-b-2 border-blue-500"></div>
          <p>Checking authentication...</p>
        </div>
      </div>
    );
  }

  // Check role/permission access
  const hasRoleAccess =
    requiredRoles.length === 0 || requiredRoles.some((role) => hasRole(role));

  if (!hasRoleAccess) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="mb-4 text-6xl text-red-500">🚫</div>
          <h1 className="mb-2 text-2xl font-bold">Access Denied</h1>
          <p className="text-gray-600">
            You don't have permission to access this page.
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
