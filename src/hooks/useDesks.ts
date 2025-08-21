"use client";

import { Desk } from "@/models/Desk";
import {
  bulkDeleteDesks,
  bulkUpdateDesks,
  createDesk,
  deleteDesk,
  getDesks,
  updateDesk,
} from "@/services/deskService";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useDesks(departmentId: string | null) {
  const queryClient = useQueryClient();
  const cacheKey = ["desks", departmentId ?? "all"];

  const {
    isLoading,
    isError,
    data: desks,
  } = useQuery({
    queryKey: [cacheKey],
    queryFn: () => getDesks(departmentId),
    refetchInterval: 2000,
    refetchIntervalInBackground: true,
    refetchOnWindowFocus: true,
    staleTime: 0,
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
      queryClient.setQueryData([cacheKey], updatedDesks);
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
      queryClient.setQueryData([cacheKey], newDesks);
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
      return [...desks, createdDesk];
    },
    onSuccess: (updatedDesks) => {
      queryClient.setQueryData([cacheKey], updatedDesks);
    },
  });

  const {
    mutateAsync: mutateDeleteDesks,
    isPending: isDeletingDesks,
    isError: isErrorDeletingDesks,
  } = useMutation({
    mutationFn: async (deptId: string) => {
      let cachedDesks = desks;
      if (!cachedDesks) {
        cachedDesks = await getDesks(deptId);
      }
      const departmentDesks = cachedDesks.filter(
        (d) => d.departmentId === deptId,
      );

      // Block if any desk is permanently assigned to a user
      const hasPermanentAssigned = departmentDesks.some(
        (d) => d.isPermanent && d.userId !== null && d.userId !== undefined,
      );
      if (hasPermanentAssigned) {
        throw new Error(
          "Cannot delete department: at least one desk is permanently assigned to a user.",
        );
      }

      const deskIds = departmentDesks.map((d) => d.id);
      await bulkDeleteDesks(deskIds);

      queryClient.setQueryData<Desk[]>(["desks", deptId], []);

      // Return deleted desk ids so callers can unassign affected users
      return departmentDesks.map((d) => d.id);
    },
  });

  const {
    mutateAsync: mutateEmptyDesks,
    isPending: isEmptyingDesks,
    isError: isErrorEmptyingDesks,
  } = useMutation({
    mutationFn: async (deskIds?: string[]) => {
      let cachedDesks = desks;
      if (!cachedDesks) {
        cachedDesks = await getDesks(departmentId);
      }
      // Select target desks: either by given ids or all non-permanent desks
      const targets =
        deskIds && deskIds.length > 0
          ? cachedDesks.filter((d) => deskIds.includes(d.id))
          : cachedDesks.filter((d) => !d.isPermanent);

      if (targets.length === 0) {
        return [] as string[];
      }

      const updates = targets.map((d) => ({ ...d, userId: null }));
      const updatedDesks = await bulkUpdateDesks(updates);

      const newCache = cachedDesks.map((d) => {
        const updated = updatedDesks.find((u) => u.id === d.id);
        return updated ? updated : d;
      });
      queryClient.setQueryData(cacheKey, newCache);

      return updatedDesks.map((d) => d.id);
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
    deleteDesks: mutateDeleteDesks,
    isDeletingDesks,
    isErrorDeletingDesks,
    emptyDesks: mutateEmptyDesks,
    isEmptyingDesks,
    isErrorEmptyingDesks,
  };
}
