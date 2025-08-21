"use client";

import { User } from "@/models/User";
import { getUser, updateUser } from "@/services/userService";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useUser(userId: string) {
  const queryClient = useQueryClient();

  const {
    isLoading,
    isError,
    data: user,
  } = useQuery({
    queryKey: ["user", userId],
    queryFn: () => getUser(userId),
  });

  const {
    mutate: updateUserMutation,
    isPending: isUpdating,
    isError: isUpdateError,
  } = useMutation({
    mutationFn: async (userData: User) => {
      return await updateUser(userData);
    },
    onSuccess: (updatedUser) => {
      queryClient.setQueryData(["user", userId], updatedUser);
    },
    onError: (error) => {
      console.error("Error updating user:", error);
    },
  });

  return {
    isLoading,
    isError,
    user,
    updateUser: updateUserMutation,
    isUpdating,
    isUpdateError,
  };
}
