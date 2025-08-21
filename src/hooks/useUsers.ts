"use client";

import { User } from "@/models/User";
import { bulkUpdateUsers, createUser, deleteUser, getUsers, updateUser } from "@/services/userService";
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

  const {
    mutate: mutateUpdateUser,
    isPending: isUpdatingUser,
    isError: isUpdatingUserError,
  } = useMutation({
    mutationFn: async (user: User) => {
      if (!users) {
        throw new Error("users data is not available.");
      }
      const updatedUser = await updateUser(user);
      return users.map((u) => (u.id === updatedUser.id ? updatedUser : u));
    },
    onSuccess: (updatedUsers) => {
      queryClient.setQueryData(["users"], updatedUsers);
    },
  })


  const {
    mutateAsync: mutateUnassignUsers,
    isPending: isUnassigningUsers,
    isError: isErrorUnassigningUsers,
    error: unassignUsersError,
  } = useMutation({
    mutationFn: async (deletedDeskIds: string[]) => {
      if (!deletedDeskIds || deletedDeskIds.length === 0) {
        return [] as string[];
      }

      // try cache first, fallback to service
      let cachedUsers = queryClient.getQueryData<User[]>(["users"]);
      if (!cachedUsers) {
        cachedUsers = await getUsers();
      }

      const affected = cachedUsers.filter(
        (u) => u.deskId !== null && deletedDeskIds.includes(u.deskId)
      );

      if (affected.length === 0) {
        return [] as string[];
      }
      const updates = affected.map((u) => ({ ...u, deskId: null }));
      await bulkUpdateUsers(updates);

      return cachedUsers.map((u) =>
        u.deskId !== null && deletedDeskIds.includes(u.deskId)
          ? { ...u, deskId: null }
          : u
      );
    },
    onSuccess: (updatedUsers) => {
      queryClient.setQueryData(["users"], updatedUsers);
    }
  });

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
    updateUser: mutateUpdateUser,
    isUpdatingUser,
    isUpdatingUserError,
    unassignUsers: mutateUnassignUsers,
    isUnassigningUsers,
    isErrorUnassigningUsers,
  };
}
