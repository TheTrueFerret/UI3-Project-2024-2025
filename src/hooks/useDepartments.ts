"use client";

import { Department } from "@/models/Department";
import {
  createDepartment,
  deleteDepartment,
  getDepartments,
  updateDepartment,
} from "@/services/departmentService";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useDepartments() {
  const queryClient = useQueryClient();

  const {
    isLoading,
    isError,
    data: departments,
  } = useQuery({
    queryKey: ["departments"],
    queryFn: () => getDepartments(),
  });

  const {
    mutate: mutateCreateDepartment,
    isPending: isCreatingDepartment,
    isError: isCreatingDepartmentError,
  } = useMutation({
    mutationFn: async (department: Department) => {
      if (!departments) {
        throw new Error("Departments data is not available.");
      }
      const newDepartment = await createDepartment(department);
      return [...departments, newDepartment];
    },
    onSuccess: (newDepartments) => {
      queryClient.setQueryData(["departments"], newDepartments);
    },
  });

  const {
    mutate: mutateDeleteDepartment,
    isPending: isDeletingDepartment,
    isError: isDeletingDepartmentError,
  } = useMutation({
    mutationFn: async (id: string) => {
      if (!departments) {
        throw new Error("Departments data is not available.");
      }
      await deleteDepartment(id);
      return departments.filter((dept) => dept.id !== id);
    },
    onSuccess: (newDepartments) => {
      queryClient.setQueryData(["departments"], newDepartments);
    },
  });

  const {
    mutate: mutateUpdateDepartment,
    isPending: isUpdatingDepartment,
    isError: isUpdatingDepartmentError,
  } = useMutation({
    mutationFn: async (department: Department) => {
      if (!departments) {
        throw new Error("Departments data is not available.");
      }
      const updatedDepartment = await updateDepartment(department);
      return departments.map((dept) =>
        dept.id === updatedDepartment.id ? updatedDepartment : dept,
      );
    },
    onSuccess: (newDepartments) => {
      queryClient.setQueryData(["departments"], newDepartments);
    },
  });

  return {
    isLoading,
    isError,
    departments,
    createDepartment: mutateCreateDepartment,
    isCreatingDepartment,
    isCreatingDepartmentError,
    deleteDepartment: mutateDeleteDepartment,
    isDeletingDepartment,
    isDeletingDepartmentError,
    updateDepartment: mutateUpdateDepartment,
    isUpdatingDepartment,
    isUpdatingDepartmentError,
  };
}
