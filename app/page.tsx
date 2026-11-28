import { usersMock } from "@/features/users/data/user.mock";
import { UserDashboard } from "@/features/users/components/user-dashboard";
export default function Home() {
  return (
    <main className=" container mx-auto p-6">
      <h1 className="mb-6 text-3xl font-bold">Dashboard de usuarios</h1>
      <UserDashboard users={usersMock} />
    </main>
  );
}
