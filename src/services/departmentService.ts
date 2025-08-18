import { Department } from "@/models/Department";
import axios from "axios";

export async function getDepartments() {
  const { data: departments } = await axios.get<Department[]>(`/departments`);
  return departments;
}

export async function getDepartment(id: number) {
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

export async function updateDepartment(department: Department) {
  const { data: updatedDepartment } = await axios.put<Department>(
    `/departments/${department.id}`,
    department,
  );
  return updatedDepartment;
}

export async function deleteDepartment(id: number) {
  await axios.delete(`/departments/${id}`);
}
