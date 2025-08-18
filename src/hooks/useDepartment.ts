import { Department } from "@/models/Department";
import { createDepartment, getDepartment, getDepartments } from "@/services/departmentService";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { de } from "zod/locales";

export function useDepartment(departmentId: number) {
  const queryClient = useQueryClient();

  const {
    isLoading,
    isError,
    data: department,
  } = useQuery({
    queryKey: ["department", departmentId],
    queryFn: () => getDepartment(departmentId),
  });


  return {
    isLoading,
    isError,
    department,
  };
}
