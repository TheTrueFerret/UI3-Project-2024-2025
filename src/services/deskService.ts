"use client";

import { Desk } from "@/models/Desk";
import axios from "axios";

export async function getDeskById(deskId: string) {
  const { data: desk } = await axios.get<Desk>(`/desks/${deskId}`);
  return desk;
}

export async function getDesks(departmentId: string | null): Promise<Desk[]> {
  const url = departmentId ? `/desks?departmentId=${departmentId}` : "/desks";
  const { data: desks } = await axios.get<Desk[]>(url);
  return desks;
}

export async function updateDesk(desk: Desk) {
  const { data: updatedDesk } = await axios.put<Desk>(
    `/desks/${desk.id}`,
    desk,
  );
  return updatedDesk;
}

export async function createDesk(desk: Desk) {
  const { data: newDesk } = await axios.post<Desk>("/desks", desk);
  return newDesk;
}

export async function deleteDesk(deskId: string) {
  await axios.delete(`/desks/${deskId}`);
}

export async function bulkDeleteDesks(deskIds: string[]) {
  await Promise.all(deskIds.map((id) => axios.delete(`/desks/${id}`)));
  return deskIds;
}

export async function bulkUpdateDesks(deskUpdates: Desk[]) {
  const updated = await Promise.all(
    deskUpdates.map((d) =>
      axios.put<Desk>(`/desks/${d.id}`, d).then((r) => r.data),
    ),
  );
  return updated;
}
