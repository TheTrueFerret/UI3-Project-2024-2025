import { User } from "@/models/User";
import axios from "axios";

axios.defaults.baseURL = process.env.NEXT_PUBLIC_JSON_BACKEND_URL;

export async function getUsers() {
  const { data: users } = await axios.get<User[]>("/users");
  return users;
}

export async function getUser(userId: number) {
  const { data: user } = await axios.get<User>(`/users/${userId}`);
  return user;
}
