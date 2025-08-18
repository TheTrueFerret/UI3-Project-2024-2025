import { Desk } from "@/models/Desk";
import axios from "axios";


export async function getDesksByDepartmentId(departmentId: number) {
  const { data: desks } = await axios.get<Desk[]>(`/desks?departmentId=${departmentId}`);
  return desks;
}


export async function updateDeskPosition(deskId: string, desk: Desk) {
  const { data: updatedDesk } = await axios.put<Desk>(`/desks/${deskId}`, desk);
  return updatedDesk;
}