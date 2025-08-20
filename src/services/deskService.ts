
"use client";

import { Desk } from "@/models/Desk";
import axios from "axios";

export async function getDeskById(deskId: string) {
  const { data: desk } = await axios.get<Desk>(`/desks/${deskId}`);
  return desk;
}

export async function getDesksByDepartmentId(departmentId: string) {
  const { data: desks } = await axios.get<Desk[]>(`/desks?departmentId=${departmentId}`);
  return desks;
}

export async function updateDesk(desk: Desk) {
  const { data: updatedDesk } = await axios.put<Desk>(`/desks/${desk.id}`, desk);
  return updatedDesk;
}

export async function createDesk(desk: Desk) {
  const { data: newDesk } = await axios.post<Desk>('/desks', desk);
  return newDesk;
}

export async function deleteDesk(deskId: string) {
  await axios.delete(`/desks/${deskId}`);
}