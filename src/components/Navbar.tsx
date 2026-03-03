"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Menu } from "lucide-react";
import NavProfile from "./NavProfile";
import WalletConnectModal from "./WalletConnectModal";

const Navbar = () => {
  return (
    <header className="fixed w-full top-0 z-40 bg-white border-b px-4">
      <nav className=" flex items-center justify-between h-16 mx-auto">
        <Link href="/" className="flex items-center space-x-2">
          <span className="font-bold text-xl">TMX Tokenize</span>
        </Link>

        <div className="flex items-center space-x-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end"></DropdownMenuContent>
          </DropdownMenu>

          <WalletConnectModal />
          <NavProfile />
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
