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

  type OrderItem = {
    id: string;
    date: string;
    orderCode: string;
    accountCode: string;
    buying: string;
    selling: string;
    action: "Buy" | "Sell";
    status: "Open" | "Closed" | "Cancelled";
  };

  type Account = {
    id: string;
    date: string;
    account: string;
    blockchain: string;
    customerCode: string;
    address: string;
    status: "NEW" | "ACTIVE" | "INACTIVE";
    type: "Managed" | "Unmanaged";
  };
}
