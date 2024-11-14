// Global.d.ts for global type declaration

import { ReactNode } from "react";

export {};

declare global {
  type NavItem = {
    title: string;
    url?: string;
    items?: NavItem[];
    icon?: ReactNode;
  };
}
