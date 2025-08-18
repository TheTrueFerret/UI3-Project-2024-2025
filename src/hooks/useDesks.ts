import { Desk } from "@/models/Desk";
import { getDesksByDepartmentId, updateDeskPosition } from "@/services/deskService";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useDesks(departmentId: number) {
  const queryClient = useQueryClient();

  const { isLoading, isError, data: desks } = useQuery({
    queryKey: ["desks", departmentId],
    queryFn: () => getDesksByDepartmentId(departmentId),
  });


  const {
    mutate: mutateUpdateDesk,
    isPending: isUpdatingDesk,
    isError: isErrorUpdatingDesk,
  } = useMutation({
    mutationFn: ({ deskId, x, y }: { deskId: string; x: number, y: number }) => {
      const newDesk = desks?.find((d) => d.id === deskId);
      if (!newDesk) throw new Error("Desk not found");
      return updateDeskPosition(deskId, {...newDesk, x: x, y: y});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["desks", departmentId] });
    },
  });

  return {
    isLoading,
    isError,
    desks,
    updateDesk: mutateUpdateDesk,
    isUpdatingDesk,
    isErrorUpdatingDesk,
  };
}


