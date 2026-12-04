
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/auth/signin");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F8F5F0] p-6">
      <div className="w-full max-w-lg rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="mb-6 text-3xl font-bold text-[#3B2418]">
          My Profile
        </h1>

        <p className="mb-4 text-lg text-[#6F5A49]">
          Welcome, {session.user.name || "User"}!
        </p>

        <div className="space-y-3">
          <div>
            <p className="text-sm text-gray-500">Name</p>
            <p className="font-medium text-[#3B2418]">
              {session.user.name || "Not provided"}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Email</p>
            <p className="font-medium text-[#3B2418]">
              {session.user.email || "Not provided"}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
