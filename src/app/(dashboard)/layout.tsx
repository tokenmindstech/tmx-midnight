import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { authOptions } from "@/lib/authOptions";
import { Search } from "lucide-react";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import navItems from "@/lib/constants";
import Link from "next/link";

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
      <div className="flex flex-row mt-16">
        <div className="h-screen w-64 fixed flex flex-col py-2 px-1">
          {/* Search Field */}
          <div className="relative">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              className="outline-none ring-0 bg-white pl-8"
              placeholder="Search"
            />
          </div>
          <div className="flex flex-col mt-5">
            <Button
              variant={"ghost"}
              className="justify-start bg-slate-600 text-white"
            >
              Dashboard
            </Button>

            {navItems &&
              navItems.map((nav, index) => (
                <div key={`title-${index}`} className="flex flex-col">
                  <Separator orientation="horizontal" className="my-4" />
                  <Label className="font-bold mb-2">{nav.title}</Label>
                  {nav &&
                    nav.items?.map((item, index) => (
                      <Button
                        key={`${nav.title}-${index}`}
                        variant={"ghost"}
                        asChild
                        className="justify-start hover:bg-slate-500 hover:text-white"
                      >
                        <Link href={item.url || "#"}>{item.title}</Link>
                      </Button>
                    ))}
                </div>
              ))}
          </div>
        </div>
        <div className="bg-white w-full ml-[260px] rounded-3xl border-red-500 m-2">
          {children}
        </div>
      </div>
    </div>
  );
}
