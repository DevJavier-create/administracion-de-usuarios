interface UserStatCardProps {
  title: string;
  value: number;
}

export default function UserStatCard({ title, value }: UserStatCardProps) {
  return (
    <div className="flex flex-col gap-5 border border-gray-400 rounded-md p-5">
      <p className="text-2xl font-semibold">{title}</p>
      <p className="text-3xl font-bold">{value}</p>
    </div>
  );
}
