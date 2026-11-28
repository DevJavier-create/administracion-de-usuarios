export interface User {
  id: number;
  name: string;
  email: string;
  active: boolean;
  role: "admin" | "user";
  createdAt: string;
}
export type UserStatusFilter = "all" | "active" | "inactive";
