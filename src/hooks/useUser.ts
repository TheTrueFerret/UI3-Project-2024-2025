import { getUser } from "@/services/userService"
import { useQuery } from "@tanstack/react-query"

export function useUser(userId: number) {
  const {isLoading, isError, data: user} = useQuery(
    {
      queryKey: ['user', userId],
      queryFn: () => getUser(userId)
    })

  return {
    isLoading,
    isError,
    user
  }
}