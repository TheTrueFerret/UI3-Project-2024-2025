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

  const updateUserMutation = useMutation({
    mutationFn: (userData: User) => {
      return updateUser(userData);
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
    updateUser: updateUserMutation.mutate,
    updateUserAsync: updateUserMutation.mutateAsync,
    isUpdating: updateUserMutation.isPending,
    updateError: updateUserMutation.error,
    isUpdateSuccess: updateUserMutation.isSuccess,
  };
}
