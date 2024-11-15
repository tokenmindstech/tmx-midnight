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
  type TransactionItem = {
    id: string;
    date: string;
    txCode: string;
    from: string;
    to: string;
    tokenAmount: string;
    tokenName: string;
    tokenTicker: string;
    fiatAmount: number;
    type: "Funding" | "Payout";
    status: "Success" | "Pending" | "Failed";
  };
}
