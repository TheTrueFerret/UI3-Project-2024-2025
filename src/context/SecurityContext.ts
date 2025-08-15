'use client'

import { User } from "@/models/User";
import { createContext } from "react";

export interface SecurityContextType {
  // User management
  user: User | null;
  loginAs: (id: number) => Promise<void>;
  logout: () => void;
  
  // Authentication & Authorization
  isAuthenticated: () => boolean;
  hasRole: (role: string) => boolean;
  getCurrentUser: () => User | null;
  
  // Additional utilities
  isOwner: (resourceUserId: number) => boolean;
  initializing: boolean
}

export const SecurityContext = createContext<SecurityContextType>({
  // User management
  user: null,
  loginAs: async () => {},
  logout: () => {},
  
  // Authentication & Authorization
  isAuthenticated: () => false,
  hasRole: () => false,
  getCurrentUser: () => null,
  
  // Additional utilities
  isOwner: () => false,
  initializing: false
});
