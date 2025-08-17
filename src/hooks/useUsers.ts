import { getUsers } from "@/services/userService";
import { useQuery } from "@tanstack/react-query";

export function useUsers() {
  const {
    isLoading,
    isError,
    data: users,
  } = useQuery({
    queryKey: ["users"],
    queryFn: () => getUsers(),
  });

  return {
    isLoading,
    isError,
    users,
  };
}
