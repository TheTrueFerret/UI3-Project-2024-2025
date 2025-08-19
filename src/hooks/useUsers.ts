"use client";

import { User } from "@/models/User";
import { createUser, deleteUser, getUsers } from "@/services/userService";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useUsers() {
  const queryClient = useQueryClient();

  const {
    isLoading,
    isError,
    data: users,
  } = useQuery({
    queryKey: ["users"],
    queryFn: () => getUsers(),
  });

  const {
    mutate: mutateCreateUser,
    isPending: isCreatingUser,
    isError: isCreatingUserError,
  } = useMutation({
    mutationFn: async (user: User) => {
      if (!users) {
        throw new Error("users data is not available.");
      }
      const newUser = await createUser(user);
      return [...users, newUser];
    },
    onSuccess: (newUsers) => {
      queryClient.setQueryData(["users"], newUsers);
    },
  });

  const {
    mutate: mutateDeleteUser,
    isPending: isDeletingUser,
    isError: isDeletingUserError,
  } = useMutation({
    mutationFn: async (userId: string) => {
      if (!users) {
        throw new Error("users data is not available.");
      }
      await deleteUser(userId);
      return users.filter((user) => user.id !== userId);
    },
    onSuccess: (updatedUsers) => {
      queryClient.setQueryData(["users"], updatedUsers);
    },
  })

  return {
    isLoading,
    isError,
    users,
    createUser: mutateCreateUser,
    isCreatingUser,
    isCreatingUserError,
    deleteUser: mutateDeleteUser,
    isDeletingUser,
    isDeletingUserError,
  };
}
