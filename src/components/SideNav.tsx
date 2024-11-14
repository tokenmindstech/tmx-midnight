import { Gauge, Search } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import navItems from "@/lib/constants";
import { Label } from "./ui/label";
import { Separator } from "./ui/separator";
import Link from "next/link";

export default function SideNav() {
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
          className="justify-start bg-slate-600 text-white"
        >
          <Gauge />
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
