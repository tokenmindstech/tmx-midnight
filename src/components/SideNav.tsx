"use client";

import { Gauge, Search } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import navItems from "@/lib/constants/navItems";
import { Label } from "./ui/label";
import { Separator } from "./ui/separator";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SideNav() {
  const path = usePathname();
  console.log("path", path);
  return (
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
          className={`justify-start ${
            path === "/"
              ? "bg-slate-600 text-white hover:bg-slate-500 hover:text-white"
              : ""
          } `}
          asChild
        >
          <Link href="/">
            <Gauge />
            Dashboard
          </Link>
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
                    className={`justify-start my-[2px] hover:bg-slate-500 hover:text-white ${
                      path.includes(item.url || "")
                        ? "bg-slate-600 text-white "
                        : ""
                    }`}
                  >
                    <Link href={item.url || "#"}>
                      {item?.icon}
                      {item.title}
                    </Link>
                  </Button>
                ))}
            </div>
          ))}
      </div>
    </div>
  );
}
