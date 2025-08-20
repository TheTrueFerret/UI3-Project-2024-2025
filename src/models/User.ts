export interface User {
  id: string;
  firstname: string;
  lastname: string;
  email: string;
  phoneNumber: string;
  profilePicture?: string;
  skills: string[];
  bio: string;
  status: Status;
  role: Role;
  deskId: string | null;
}

export type Status = "office" | "remote" | "vacation" | "sick";

export type Role = "admin" | "user";
