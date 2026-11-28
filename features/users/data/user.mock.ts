import type { User } from "../types/user.types";
export const usersMock: User[] = [
  {
    id: 1,
    name: "Carlos García",
    email: "carlos@example.com",
    active: true,
    role: "admin",
    createdAt: "2026-01-15",
  },
  {
    id: 2,
    name: "Ana Lopez",
    email: "ana@example.com",
    active: false,
    role: "user",
    createdAt: "2026-01-15",
  },
  {
    id: 3,
    name: "Pedro Martinez",
    email: "pedro@example.com",
    active: true,
    role: "user",
    createdAt: "2026-01-15",
  },
  {
    id: 4,
    name: "Laura Rodriguez",
    email: "laura@example.com",
    active: true,
    role: "admin",
    createdAt: "2026-01-15",
  },
  {
    id: 5,
    name: "Andres Perez",
    email: "andres@example.com",
    active: false,
    role: "user",
    createdAt: "2026-01-15",
  },
];
