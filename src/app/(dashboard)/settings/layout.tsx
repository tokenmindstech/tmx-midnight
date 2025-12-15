"use client";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SettingsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  return (
    <div className="flex flex-col">
      <h1 className="font-bold text-3xl">Settings</h1>
      <Separator className="my-2" />
      <div className="flex flex-row gap-4">
        <div className="flex flex-col max-w-[200px] rounded-sm bg-gray-100">
          <ul className="w-full">
            <li className="w-full">
              <Button
                className={`w-full justify-start text-sm hover:underline ${
                  pathname === "/settings" ? "underline" : ""
                }`}
                variant={"ghost"}
                asChild
              >
                <Link href="/settings">Configurations</Link>
              </Button>
            </li>
            <li className="w-full">
              <Button
                className={`w-full justify-start text-sm hover:underline ${
                  pathname?.includes("/contacts") ? "underline" : ""
                }`}
                variant={"ghost"}
                asChild
              >
                <Link href="/settings/contacts">Contacts</Link>
              </Button>
            </li>
            <li className="w-full">
              <Button
                className={`w-full justify-start text-sm hover:underline ${
                  pathname?.includes("/blockchains") ? "underline" : ""
                }`}
                variant={"ghost"}
                asChild
              >
                <Link href="/settings/blockchains">Blockchains</Link>
              </Button>
            </li>
            <li className="w-full">
              <Button
                className={`w-full justify-start text-sm hover:underline ${
                  pathname?.includes("/payment-methods") ? "underline" : ""
                }`}
                variant={"ghost"}
                asChild
              >
                <Link href="/settings/payment-methods">Payment methods</Link>
              </Button>
            </li>
            <li className="w-full">
              <Button
                className={`w-full justify-start text-sm hover:underline ${
                  pathname?.includes("/trust-levels") ? "underline" : ""
                }`}
                variant={"ghost"}
                asChild
              >
                <Link href="/settings/trust-levels">Trust levels</Link>
              </Button>
            </li>
            <li className="w-full">
              <Button
                className={`w-full justify-start text-sm hover:underline ${
                  pathname?.includes("/fee-payers") ? "underline" : ""
                }`}
                variant={"ghost"}
                asChild
              >
                <Link href="/settings/fee-payers">Network Fee Accounts</Link>
              </Button>
            </li>
            <li className="w-full">
              <Button
                className={`w-full justify-start text-sm hover:underline ${
                  pathname?.includes("/token-definitions") ? "underline" : ""
                }`}
                variant={"ghost"}
                asChild
              >
                <Link href="/settings/token-definitions">
                  Token Definitions
                </Link>
              </Button>
            </li>
            <li className="w-full">
              <Button
                className={`w-full justify-start text-sm hover:underline ${
                  pathname?.includes("/taxonomy-schema") ? "underline" : ""
                }`}
                variant={"ghost"}
                asChild
              >
                <Link href="/settings/taxonomy-schema">Taxonomy Schema</Link>
              </Button>
            </li>
          </ul>
        </div>
        {children}
      </div>
    </div>
  );
}
