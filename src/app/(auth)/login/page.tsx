"use client";

import { ExistingUser } from "@/components/ExistingUser";
import { SecurityContext } from "@/context/SecurityContext";
import { useUsers } from "@/hooks/useUsers";
import { User } from "@/models/User";
import { useRouter } from "next/navigation";
import { useContext } from "react";

// TODO use server components to fetch the users (this is something that optimizes the page a bit)
export default function LoginPage() {
  const router = useRouter();
  const { loginAs } = useContext(SecurityContext);
  const { users, isLoading, isError } = useUsers();

  const handleLogin = async (userId: string) => {
    await loginAs(userId);
    router.push("/app");
  };

  if (isLoading) {
    return <p>Loading users...</p>;
  }

  if (isError) {
    return <p>Failed to load users</p>;
  }

  return (
    <div className="mt-10 flex flex-col items-center gap-6">
      <h1 className="text-2xl font-bold">Login</h1>
      <div className="grid gap-4">
        {users?.map((user: User) => (
          <ExistingUser
            key={user.id}
            user={user}
            onClick={() => handleLogin(user.id)}
          />
        ))}
      </div>
    </div>
  );
}
