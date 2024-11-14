import Navbar from "@/components/Navbar";
import { authOptions } from "@/lib/authOptions";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import SideNav from "@/components/SideNav";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/auth");
  }
  return (
    <div>
      <Navbar />
      <div className="flex flex-row mt-16 h-[90vh]">
        <SideNav />
        <div className="bg-white w-full ml-[260px] rounded-3xl border-red-500 m-2 h-full p-4">
          {children}
        </div>
      </div>
    </div>
  );
}
