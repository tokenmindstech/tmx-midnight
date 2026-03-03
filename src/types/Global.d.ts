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
    date: string;                  // Transaction execution timestamp
    txCode: string;                // Canton ledger offset (hex)
    partyId: string;               // Canton party ID of counterparty
    tokenSymbol: string;           // RWA token symbol
    tokenAmount: string;           // Quantity transferred
    direction: "Transfer" | "Issue" | "Redeem" | "Return";
    synchronizerId?: string;       // Canton synchronizer domain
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

  type InstitutionalWallet = {
    id: string;
    date: string;
    wallet: string;
    investorCode: string;
    partyId: string;               // Canton party ID (replaces EVM address)
    status: "NEW" | "ACTIVE" | "VALID" | "INVALID" | "DELETED" | "INRECOVERY";
    type: "Custodial" | "Self-Custodial";
  };

  type Asset = {
    id: string;
    name: string;
    symbol: string;
    refId?: string;
    type: string;
    status:
      | "Live"
      | "Paused"
      | "Redeeming"
      | "Draft"
      | "Closed"
      | "Active"
      | "Inactive"
      | "Pending"
      | "Suspended";
    totalSupply: number;
    circulating: number;
    approvedInvestors: number;
    pendingActions: number;
    lastActivity: string;

    // Asset Details (optional for backward compatibility)
    decimals?: string;
    assetTokenType?: string;
    underlyingAssetDescription?: string;

    // Compliance Policy - Jurisdiction
    unitedStates?: boolean;

    // Base Requirements
    kycAmlCleared?: boolean;
    sanctionsScreened?: boolean;
    pepCheck?: boolean;

    // Investor Type
    retailInvestor?: boolean;
    institutional?: boolean;
    accreditedInvestor?: boolean;
    qualifiedPurchaser?: boolean;
    specializedInvestor?: boolean;

    // Token Lock-ups
    initialHoldingPeriod?: boolean;
    holdingPeriodMonths?: string;

    // Currency-Pegged Token options
    mintBurnEnabled?: boolean;
    fixedExchangeRate?: boolean;
    issuerControlledSupply?: boolean;

    // Asset-Backed Token options
    redemptionEnabled?: boolean;
    redemptionWindowEnabled?: boolean;
    externalCustodianRef?: boolean;

    // Security Token options
    securityShares?: boolean;
    securityBonds?: boolean;
    securityFundUnits?: boolean;

    // Corporate Actions
    dividends?: boolean;
    stockPayments?: boolean;
    capitalCalls?: boolean;

    // Distribution Schedule
    distributionSchedule?: string;

    // Trading Fees
    fees?: number;
  };

  type Investor = {
    id: string;
    date: string;
    investorId: string;
    entityType: "Individual" | "Institution";
    name: string;
    email: string;
    country: string;
    verificationType: "ZK-Verified" | "KYC Verified";
    level: "Accredited" | "Institutional" | "Retail (Allowed)" | "Restricted";
    assetAccess: string;
    status: "Verified" | "Pending Verification" | "Restricted" | "Revoked";
  };

  type Mail = {
    id: string;
    date: string;
    email: string;
    type: string;
    status: "Draft" | "Ready" | "Sent" | "Failed";
    count: number;
    account: string;
    customerCode: string;
  };

  type Payout = {
    id: string;
    date: string;
    accountCode: string;
    transactionCode: string;
    tokenAmount: number;
    tokenSymbol: string;
    amount: number;
    currency: "USD" | "EUR" | "GBP";
    iban: string;
    name: string;
  };

  type ReportItem = {
    id: string;
    from: string;
    to: string;
    date: string;
    option: "Tokens" | "Transactions" | "Compliance Reports";
    status: "Success" | "Pending" | "Failed";
  };

  type PaymentMethod = {
    id: string;
    code: string;
    name: string;
    method: string;
    type: "SELL" | "BUY";
    currency: "USD" | "EUR" | "GBP";
    serviceFee: number;
    bankFixed: number;
    bankPercentage: number;
  };

  type TrustLevel = {
    id: string;
    name: string;
    type: "ALL";
    buyLimitDay: number;
    buyLimitMonth: number;
    sellLimitDay: number;
    sellLimitMonth: number;
    tokenBalanceLimit: number;
  };

  type FeePayer = {
    id: string;
    publicKey: string;
    status: "Available" | "Inactive";
    type: "Fee";
    statusChange: string;
    balance: number;
  };

  type TokenPeggedByCurrency = {
    id: string;
    createdAt: string;
    status: "Disabled" | "Active";
    name: string;
    code: string;
    blockchain: "ETH" | "BSC" | "BASE";
    peggedBy?: "USD" | "EUR" | "GBP";
    rate: string;
  };

  type TokenPeggedByAsset = {
    id: string;
    createdAt: string;
    status: "Disabled" | "Active";
    name: string;
    code: string;
    blockchain: "ETH" | "BSC" | "BASE";
    ownership: "Internal" | "External";
  };

  type TaxonomySchema = {
    id: string;
    code: string;
    name: string;
    description: string;
    createdAt: string;
    updatedAt: string;
  };

  type User = {
    id: string;
    name: string;
    email: string;
    role: "Administrator" | "Auditor" | "Compliance" | "Support" | "Treasuerer";
    mfa: boolean;
    status: "Active" | "Inactive";
    registered: "Yes" | "Pending";
    createdAt: string;
    lastLogin: string;
  };

  type SanctionItem = {
    id: string;
    listName: string;
    code: string;
    version: number;
    uploader: string;
    status: "Live" | "Disabled";
    nameCount: number;
    aliasCount: number;
  };
}
