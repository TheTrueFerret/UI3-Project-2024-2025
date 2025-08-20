"use client";

import { getDeskById } from "@/services/deskService";
import { useQuery } from "@tanstack/react-query";

export function useDesk(deskId: string) {

  const {
    isLoading,
    isError,
    data: desk,
  } = useQuery({
    queryKey: ["desk", deskId],
    queryFn: () => getDeskById(deskId),
  });

  return {
    isLoading,
    isError,
    desk,
  }
}

