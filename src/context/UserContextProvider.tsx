'use client'

import { User } from "@/models/User";
import { ReactNode, useState } from "react";
import { UserContext } from "./UserContext";
import { getUser } from "@/services/userService";

interface UserRoleProviderProps {
  children: ReactNode;
}

export default function UserContextProvider({
  children,
}: UserRoleProviderProps) {
  const [user, setUser] = useState<User | null>(null);

  const loginAs = async (userId: number) => {
    setUser(await getUser(userId));
  };

  const logout = () => setUser(null);

  return (
    <UserContext.Provider
      value={{
        user,
        loginAs,
        logout,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}
