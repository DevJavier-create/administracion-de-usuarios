"use client";

import { useState } from "react";
import type { User, UserStatusFilter } from "../types/user.types";
import { UserList } from "./user-list";
import UserStatCard from "./user-stat-card";
interface UserDashboardProps {
  users: User[];
}

export function UserDashboard({ users }: UserDashboardProps) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<UserStatusFilter>("all");
  const filteredUsers = users.filter((user) => {
    const matchesSearch = user.name
      .toLowerCase()
      .includes(search.toLowerCase().trim());
    const matchesStatus =
      status === "all" ||
      (status === "active" && user.active) ||
      (status === "inactive" && !user.active);

    return matchesSearch && matchesStatus;
  });
  const totalUsers = users.length;
  const activeUsers = users.filter((user) => user.active === true).length;
  const inactiveUsers = totalUsers - activeUsers;
  return (
    <section className="space-y-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <UserStatCard title="Total de usuarios" value={totalUsers} />

        <UserStatCard title="Usuarios activos" value={activeUsers} />

        <UserStatCard title="Usuarios inactivos" value={inactiveUsers} />
      </div>
      <input
        type="search"
        placeholder="Buscar usuario..."
        className="w-full rounded-lg border p-3"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="flex gap-2">
        <button
          className="w-fit rounded-full bg-gray-100 px-4"
          onClick={() => setStatus("all")}
        >
          Todos
        </button>

        <button
          className="w-fit rounded-full bg-gray-100 px-4"
          onClick={() => setStatus("active")}
        >
          Activos
        </button>

        <button
          className="w-fit rounded-full bg-gray-100 px-4"
          onClick={() => setStatus("inactive")}
        >
          Inactivos
        </button>
      </div>
      <UserList users={filteredUsers} />
    </section>
  );
}
