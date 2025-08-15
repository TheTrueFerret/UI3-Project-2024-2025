"use client";

import { User } from "@/models/User";
import { ReactNode, useEffect, useState } from "react";
import { getUser } from "@/services/userService";
import { SecurityContext } from "./SecurityContext";

interface UserRoleProviderProps {
  children: ReactNode;
}

export default function SecurityContextProvider({
  children,
}: UserRoleProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [initializing, setInitializing] = useState<boolean>(true);

// Restore session from sessionStorage on mount
  useEffect(() => {
    const restore = async () => {
      const stored = sessionStorage.getItem("userId");
      if (!stored) {
        setInitializing(false);
        return;
      }

      const id = Number(stored);
      if (Number.isNaN(id)) {
        sessionStorage.removeItem("userId");
        setInitializing(false);
        return;
      }

      try {
        const fetchedUser = await getUser(id);
        setUser(fetchedUser);
      } catch (err) {
        console.error("Failed to restore user from sessionStorage:", err);
        sessionStorage.removeItem("userId");
        setUser(null);
      } finally {
        setInitializing(false);
      }
    };

    restore();
  }, []);

  async function loginAs(userId: number) {
    try {
      const fetchedUser = await getUser(userId);
      sessionStorage.setItem("userId", String(fetchedUser.id));
      setUser(fetchedUser);
    } catch (error) {
      console.error("Login failed:", error);
      sessionStorage.removeItem("userId");
      setUser(null);
      throw error;
    }
  }

  async function logout() {
    sessionStorage.removeItem("userId");
    setUser(null);
  };

  function isAuthenticated() {
      return user !== null && user !== undefined;
  }

  function getCurrentUser() {
    return user;
  };

  function hasRole(role: string) {
    if (!user) return false;
    
    if (user.role) {
      return user.role === role;
    }
    
    return false;
  };

  function isOwner(resourceUserId: number) {
    return user?.id === resourceUserId;
  };

  const contextValue = {
    // User management
    user,
    loginAs,
    logout,

    // Authentication & Authorization
    isAuthenticated,
    hasRole,
    getCurrentUser,

    // Additional utilities
    isOwner,

    initializing,
  };

  return (
    <SecurityContext.Provider value={contextValue}>
      {children}
    </SecurityContext.Provider>
  );
}
