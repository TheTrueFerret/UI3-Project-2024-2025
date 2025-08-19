"use client";

import { Desk } from "@/models/Desk";
import {
  createDesk,
  deleteDesk,
  getDesksByDepartmentId,
  updateDesk,
} from "@/services/deskService";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useDesks(departmentId: string) {
  const queryClient = useQueryClient();

  const {
    isLoading,
    isError,
    data: desks,
  } = useQuery({
    queryKey: ["desks", departmentId],
    queryFn: () => getDesksByDepartmentId(departmentId),
  });

  const {
    mutate: mutateUpdateDesk,
    isPending: isUpdatingDesk,
    isError: isErrorUpdatingDesk,
  } = useMutation({
    mutationFn: async (desk: Desk) => {
      if (!desks) {
        throw new Error("desks data is not available.");
      }
      const updatedDesk = await updateDesk(desk);
      return desks.map((d) => (d.id === updatedDesk.id ? updatedDesk : d));
    },
    onSuccess: (updatedDesks) => {
      queryClient.setQueryData(["desks", departmentId], updatedDesks);
    },
  });

  const {
    mutate: mutateDeleteDesk,
    isPending: isDeletingDesk,
    isError: isErrorDeletingDesk,
  } = useMutation({
    mutationFn: async (deskId: string) => {
      if (!desks) {
        throw new Error("desks data is not available.");
      }
      await deleteDesk(deskId);
      return desks.filter((desk) => desk.id !== deskId);
    },
    onSuccess: (newDesks) => {
      queryClient.setQueryData(["desks", departmentId], newDesks);
    },
  });

  const {
    mutate: mutateCreateDesk,
    isPending: isCreatingDesk,
    isError: isErrorCreatingDesk,
  } = useMutation({
    mutationFn: async (newDesk: Desk) => {
      if (!desks) {
        throw new Error("desks data is not available.");
      }
      const createdDesk = await createDesk(newDesk);
      return desks.map((d) => (d.id === createdDesk.id ? createdDesk : d));
    },
    onSuccess: (updatedDesks) => {
      queryClient.setQueryData(["desks", departmentId], updatedDesks);
    },
  });

  return {
    isLoading,
    isError,
    desks,
    updateDesk: mutateUpdateDesk,
    isUpdatingDesk,
    isErrorUpdatingDesk,
    deleteDesk: mutateDeleteDesk,
    isDeletingDesk,
    isErrorDeletingDesk,
    createDesk: mutateCreateDesk,
    isCreatingDesk,
    isErrorCreatingDesk,
  };
}
