import { Department } from "@/models/Department";
import axios from "axios";

export async function getDepartments() {
  const { data: departments } = await axios.get<Department[]>(`/departments`);
  return departments;
}

export async function getDepartmentById(id: string) {
  const { data: department } = await axios.get<Department>(
    `/departments/${id}`,
  );
  return department;
}

export async function createDepartment(department: Department) {
  const { data: newDepartment } = await axios.post<Department>(
    `/departments`,
    department,
  );
  return newDepartment;
}

export async function updateDepartment(id: string, department: Department) {
  const { data: updatedDepartment } = await axios.put<Department>(
    `/departments/${id}`,
    department,
  );
  return updatedDepartment;
}

export async function deleteDepartment(id: string) {
  await axios.delete(`/departments/${id}`);
}
