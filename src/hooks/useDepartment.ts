"use client";

import { getDepartment } from "@/services/departmentService";
import { useQuery } from "@tanstack/react-query";

export function useDepartment(departmentId: string) {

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
