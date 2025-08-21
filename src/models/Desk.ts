export interface Desk {
  id: string;
  identification: string;
  x: number;
  y: number;
  width: number;
  height: number;
  departmentId: string;
  userId: string | null;
  isPermanent: boolean;
}
