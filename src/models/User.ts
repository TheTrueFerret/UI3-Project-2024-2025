
export interface User {
  id: number;
  firstname: string;
  lastname: string;
  email: string;
  phoneNumber: string;
  profilePicture?: string;
  skills: string[];
  bio: string;
  status: Status;
  role: Role;
}

export type Status = 'office' | 'remote' | 'vacation' | 'sick';

export type Role = 'admin' | 'user';
