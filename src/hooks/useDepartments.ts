import { Department } from "@/models/Department"
import { createDepartment, getDepartments } from "@/services/departmentService"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"


export function useDepartments() {
  const queryClient = useQueryClient();

  const {isLoading, isError, data: departments} = useQuery(
    {
      queryKey: ['departments'],
      queryFn: () => getDepartments()
    })


    const {
      mutate: mutateCreateDepartment,
      isPending: isCreatingDepartment,
      isError: isCreatingDepartmentError
    } = useMutation({
      mutationFn: async (department: Department) => {
        if (!departments) {
          throw new Error('Departments data is not available.')
        }
        const newDepartment = await createDepartment(department)
        return departments.push(newDepartment)
      },
      onSuccess: (newDepartments) => {
        queryClient.setQueryData(['departments'], newDepartments)
      }
    })

    // async function deleteDepartment(id: string) { ... }
    
  return {
    isLoading,
    isError,
    departments,
    createDepartment: mutateCreateDepartment,
    isCreatingDepartment,
    isCreatingDepartmentError
  }
}