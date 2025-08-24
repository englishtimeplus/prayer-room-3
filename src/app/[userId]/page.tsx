import { notFound } from "next/navigation";

interface ProfilePageProps {
  params: Promise<{
    userId: string;
  }>;
}

export default async function ProfilePage({ params }: ProfilePageProps) {
  const { userId } = await params;
  console.log(userId);
  // 여기서 DB/API 요청 (예: Prisma, fetch 등)
  // const user = await db.user.findUnique({ where: { id: userId } })

  // 없으면 404
  // if (!user) return notFound()

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">User Profile</h1>
      <p>User ID: {userId}</p>
      {/* <p>Username: {user.name}</p> */}
    </div>
  );
}
