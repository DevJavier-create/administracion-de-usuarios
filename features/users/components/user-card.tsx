import type { User } from "../types/user.types";
interface UserCardProps {
  user: User;
}

export function UserCard({ user }: UserCardProps) {
  return (
    <article className="rounded-lg border p-4">
      <h2 className="text-lg font-semibold">{user.name}</h2>
      <p>{user.email}</p>
      <p>{user.role}</p>
      <p>{user.createdAt}</p>
      <p
        className={`w-fit rounded-full px-3 text-sm font-medium ${
          user.active
            ? "border border-green-600 bg-green-50 text-green-600"
            : "border border-red-600 bg-red-50 text-red-600"
        }`}
      >
        {user.active ? "Activo" : "Inactivo"}
      </p>
    </article>
  );
}
