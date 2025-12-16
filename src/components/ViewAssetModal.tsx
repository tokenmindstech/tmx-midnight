"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";

interface ViewAssetModalProps {
  asset: Asset | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function ViewAssetModal({
  asset,
  open,
  onOpenChange,
}: ViewAssetModalProps) {
  const [activeTab, setActiveTab] = useState("asset-details");

  if (!asset) return null;

  // Mock compliance data - in real app this would come from the asset data
  const complianceData = {
    unitedStates: true,
    kycAmlCleared: true,
    sanctionsScreened: true,
    pepCheck: false,
    retailInvestor: false,
    institutional: true,
    accreditedInvestor: true,
    qualifiedPurchaser: false,
    specializedInvestor: false,
    initialHoldingPeriod: true,
    holdingPeriodMonths: "12",
    // Token type specific features
    mintBurnEnabled: false,
    fixedExchangeRate: false,
    issuerControlledSupply: false,
    redemptionEnabled: false,
    redemptionWindowEnabled: false,
    externalCustodianRef: false,
    securityShares: false,
    securityBonds: true,
    securityFundUnits: false,
    dividends: true,
    stockPayments: false,
    capitalCalls: false,
    distributionSchedule: "Quarterly",
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[900px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Asset Details</DialogTitle>
          <DialogDescription>
            View tokenized asset configuration and compliance policy.
          </DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="asset-details">Asset Details</TabsTrigger>
            <TabsTrigger value="compliance">Compliance Policy</TabsTrigger>
          </TabsList>

          {/* Asset Details Tab */}
          <TabsContent value="asset-details" className="space-y-6 mt-6">
            <div className="space-y-4">
              {/* Asset Name */}
              <div>
                <Label className="text-xs text-muted-foreground">
                  Asset Name
                </Label>
                <p className="text-sm font-medium mt-1">{asset.name}</p>
              </div>

              {/* Token Symbol and Ref ID */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-xs text-muted-foreground">
                    Token Symbol
                  </Label>
                  <p className="text-sm font-mono mt-1">{asset.symbol}</p>
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">
                    Underlying Asset Ref ID
                  </Label>
                  <p className="text-sm font-mono mt-1">{asset.refId || "—"}</p>
                </div>
              </div>

              {/* Total Supply, Decimals */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-xs text-muted-foreground">
                    Total Supply
                  </Label>
                  <p className="text-sm mt-1">
                    {asset.totalSupply.toLocaleString()}
                  </p>
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">
                    Decimals
                  </Label>
                  <p className="text-sm mt-1">{asset.decimals || "18"}</p>
                </div>
              </div>

              {/* Trading Fees */}
              <div>
                <Label className="text-xs text-muted-foreground">
                  Trading Fees
                </Label>
                <p className="text-sm mt-1">{asset.fees || 0}%</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Fees charged by issuer when the asset is traded
                </p>
              </div>

              {/* Status and Type */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-xs text-muted-foreground">
                    Asset Token Type
                  </Label>
                  <p className="text-sm mt-1">{asset.type}</p>
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">
                    Status
                  </Label>
                  <div className="mt-1">
                    <Badge
                      variant={
                        asset.status === "Live" || asset.status === "Active"
                          ? "default"
                          : asset.status === "Pending" ||
                            asset.status === "Draft"
                          ? "secondary"
                          : asset.status === "Paused" ||
                            asset.status === "Redeeming"
                          ? "outline"
                          : "destructive"
                      }
                    >
                      {asset.status}
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Circulating Supply */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-xs text-muted-foreground">
                    Circulating Supply
                  </Label>
                  <p className="text-sm mt-1">
                    {asset.circulating.toLocaleString()}
                  </p>
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">
                    Approved Investors
                  </Label>
                  <p className="text-sm mt-1">{asset.approvedInvestors}</p>
                </div>
              </div>

              {/* Last Activity */}
              <div>
                <Label className="text-xs text-muted-foreground">
                  Last Activity
                </Label>
                <p className="text-sm mt-1">
                  {new Date(asset.lastActivity).toLocaleDateString()}
                </p>
              </div>

              {/* Underlying Asset Description */}
              <div>
                <Label className="text-xs text-muted-foreground">
                  Underlying Asset Description
                </Label>
                <p className="text-sm mt-1 text-muted-foreground">
                  Portfolio of commercial properties in Southeast Asia with
                  diversified tenant base across retail, office, and industrial
                  sectors. Properties are professionally managed with stable
                  occupancy rates and long-term lease agreements.
                </p>
              </div>
            </div>
          </TabsContent>

          {/* Compliance Policy Tab */}
          <TabsContent value="compliance" className="space-y-6 mt-6">
            <div className="space-y-8">
              {/* Jurisdiction & Geographic Rules */}
              <div className="space-y-4">
                <h3 className="font-semibold text-sm">
                  JURISDICTION & GEOGRAPHIC RULES
                </h3>
                <div>
                  <Label className="text-sm text-muted-foreground">
                    Allowed Investor Jurisdictions:
                  </Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {complianceData.unitedStates && (
                      <Badge
                        variant="secondary"
                        className="flex items-center gap-1"
                      >
                        <Check className="h-3 w-3" />
                        United States
                      </Badge>
                    )}
                  </div>
                </div>
              </div>

              {/* Investor Qualifications & Attributes */}
              <div className="space-y-4">
                <h3 className="font-semibold text-sm">
                  INVESTOR QUALIFICATIONS & ATTRIBUTES
                </h3>

                <div className="space-y-3">
                  <Label className="text-sm font-medium">
                    Base Requirements:
                  </Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {complianceData.kycAmlCleared && (
                      <Badge
                        variant="secondary"
                        className="flex items-center gap-1"
                      >
                        <Check className="h-3 w-3" />
                        KYC/AML Cleared (USA Verified)
                      </Badge>
                    )}
                    {complianceData.sanctionsScreened && (
                      <Badge
                        variant="secondary"
                        className="flex items-center gap-1"
                      >
                        <Check className="h-3 w-3" />
                        Sanctions Screened (USA Verified)
                      </Badge>
                    )}
                    {complianceData.pepCheck && (
                      <Badge
                        variant="secondary"
                        className="flex items-center gap-1"
                      >
                        <Check className="h-3 w-3" />
                        Politically Exposed Person (PEP) Check
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="space-y-3 pt-3">
                  <Label className="text-sm font-medium">
                    Investor Type & Sophistication:
                  </Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {complianceData.retailInvestor && (
                      <Badge
                        variant="secondary"
                        className="flex items-center gap-1"
                      >
                        <Check className="h-3 w-3" />
                        Retail Investor
                      </Badge>
                    )}
                    {complianceData.institutional && (
                      <Badge
                        variant="secondary"
                        className="flex items-center gap-1"
                      >
                        <Check className="h-3 w-3" />
                        Institutional
                      </Badge>
                    )}
                    {complianceData.accreditedInvestor && (
                      <Badge
                        variant="secondary"
                        className="flex items-center gap-1"
                      >
                        <Check className="h-3 w-3" />
                        Accredited Investor
                      </Badge>
                    )}
                    {complianceData.qualifiedPurchaser && (
                      <Badge
                        variant="secondary"
                        className="flex items-center gap-1"
                      >
                        <Check className="h-3 w-3" />
                        Qualified Purchaser
                      </Badge>
                    )}
                    {complianceData.specializedInvestor && (
                      <Badge
                        variant="secondary"
                        className="flex items-center gap-1"
                      >
                        <Check className="h-3 w-3" />
                        Sophisticated Investor
                      </Badge>
                    )}
                  </div>
                </div>
              </div>

              {/* Token Lock-ups & Holding Periods */}
              <div className="space-y-4">
                <h3 className="font-semibold text-sm">
                  TOKEN LOCK-UPS & HOLDING PERIODS
                </h3>
                {complianceData.initialHoldingPeriod ? (
                  <div>
                    <Label className="text-sm text-muted-foreground">
                      Initial Holding Period
                    </Label>
                    <p className="text-sm mt-1">
                      {complianceData.holdingPeriodMonths} months
                    </p>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    No holding period required
                  </p>
                )}
              </div>

              {/* Dynamic sections based on asset type */}
              {asset.type === "Currency-Pegged Token" && (
                <div className="space-y-4 border-t pt-6">
                  <h3 className="font-semibold text-sm">ASSET FUNCTIONS</h3>
                  <div className="flex flex-wrap gap-2">
                    {complianceData.mintBurnEnabled && (
                      <Badge
                        variant="outline"
                        className="flex items-center gap-1"
                      >
                        <Check className="h-3 w-3" />
                        Mint & Burn Enabled
                      </Badge>
                    )}
                    {complianceData.fixedExchangeRate && (
                      <Badge
                        variant="outline"
                        className="flex items-center gap-1"
                      >
                        <Check className="h-3 w-3" />
                        Fixed Exchange Rate
                      </Badge>
                    )}
                    {complianceData.issuerControlledSupply && (
                      <Badge
                        variant="outline"
                        className="flex items-center gap-1"
                      >
                        <Check className="h-3 w-3" />
                        Issuer-Controlled Supply
                      </Badge>
                    )}
                  </div>
                </div>
              )}

              {asset.type === "Asset-Backed Token" && (
                <div className="space-y-4 border-t pt-6">
                  <h3 className="font-semibold text-sm">ASSET FUNCTIONS</h3>
                  <div className="flex flex-wrap gap-2">
                    {complianceData.redemptionEnabled && (
                      <Badge
                        variant="outline"
                        className="flex items-center gap-1"
                      >
                        <Check className="h-3 w-3" />
                        Redemption Enabled
                      </Badge>
                    )}
                    {complianceData.redemptionWindowEnabled && (
                      <Badge
                        variant="outline"
                        className="flex items-center gap-1"
                      >
                        <Check className="h-3 w-3" />
                        Redemption Window Enabled
                      </Badge>
                    )}
                    {complianceData.externalCustodianRef && (
                      <Badge
                        variant="outline"
                        className="flex items-center gap-1"
                      >
                        <Check className="h-3 w-3" />
                        External Custodian Reference
                      </Badge>
                    )}
                  </div>
                </div>
              )}

              {asset.type === "Securities Token" && (
                <div className="space-y-4 border-t pt-6">
                  <h3 className="font-semibold text-sm">ASSET FUNCTIONS</h3>
                  <div className="space-y-4">
                    <div>
                      <Label className="text-sm text-muted-foreground">
                        Security Type:
                      </Label>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {complianceData.securityShares && (
                          <Badge
                            variant="outline"
                            className="flex items-center gap-1"
                          >
                            <Check className="h-3 w-3" />
                            Shares / Equity
                          </Badge>
                        )}
                        {complianceData.securityBonds && (
                          <Badge
                            variant="outline"
                            className="flex items-center gap-1"
                          >
                            <Check className="h-3 w-3" />
                            Bonds / Debt
                          </Badge>
                        )}
                        {complianceData.securityFundUnits && (
                          <Badge
                            variant="outline"
                            className="flex items-center gap-1"
                          >
                            <Check className="h-3 w-3" />
                            Fund Units
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div>
                      <Label className="text-sm text-muted-foreground">
                        Corporate Actions:
                      </Label>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {complianceData.dividends && (
                          <Badge
                            variant="outline"
                            className="flex items-center gap-1"
                          >
                            <Check className="h-3 w-3" />
                            Dividends / Distributions
                          </Badge>
                        )}
                        {complianceData.stockPayments && (
                          <Badge
                            variant="outline"
                            className="flex items-center gap-1"
                          >
                            <Check className="h-3 w-3" />
                            Stock Payments / Bonus Shares
                          </Badge>
                        )}
                        {complianceData.capitalCalls && (
                          <Badge
                            variant="outline"
                            className="flex items-center gap-1"
                          >
                            <Check className="h-3 w-3" />
                            Capital Calls
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div>
                      <Label className="text-sm text-muted-foreground">
                        Distribution Schedule:
                      </Label>
                      <p className="text-sm mt-1">
                        {complianceData.distributionSchedule}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
