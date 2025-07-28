'use client'

import { User } from "@/models/User";
import { createContext } from "react";

export interface UserContextType {
  user: User | null;
  loginAs: (id: number) => void;
  logout: () => void;
}

export const UserContext = createContext<UserContextType>({
  user: null,
  loginAs: () => {},
  logout: () => {},
});
