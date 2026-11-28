import type { User } from "../types/user.types";
import { UserCard } from "./user-card";

interface UserListProps {
  users: User[];
}

export function UserList({ users }: UserListProps) {
  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </section>
  );
}
