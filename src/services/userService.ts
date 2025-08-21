"use client";

import { User } from "@/models/User";
import axios from "axios";

axios.defaults.baseURL = process.env.NEXT_PUBLIC_JSON_BACKEND_URL;

export async function getUsers() {
  const { data: users } = await axios.get<User[]>("/users");
  return users;
}

export async function getUser(userId: string) {
  const { data: user } = await axios.get<User>(`/users/${userId}`);
  return user;
}

export async function deleteUser(userId: string) {
  await axios.delete(`/users/${userId}`);
  return userId;
}

export async function createUser(user: User) {
  const { data: newUser } = await axios.post<User>("/users", user);
  return newUser;
}

export async function updateUser(user: User) {
  const { data: updatedUser } = await axios.put<User>(
    `/users/${user.id}`,
    user,
  );
  return updatedUser;
}

export async function bulkUpdateUsers(users: User[]) {
  const updated = await Promise.all(
    users.map((u) => axios.put<User>(`/users/${u.id}`, u).then((r) => r.data)),
  );
  return updated;
}
