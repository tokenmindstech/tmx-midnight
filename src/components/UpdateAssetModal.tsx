"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

interface UpdateAssetModalProps {
  asset: Asset | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function UpdateAssetModal({
  asset,
  open,
  onOpenChange,
}: UpdateAssetModalProps) {
  const [activeTab, setActiveTab] = useState("asset-details");
  const [formData, setFormData] = useState({
    // Asset Details
    assetName: "",
    tokenSymbol: "",
    totalSupply: "",
    decimals: "18",
    assetTokenType: "Currency-Pegged Token",
    underlyingAssetDescription: "",

    // Compliance Policy
    // Jurisdiction
    unitedStates: true,

    // Base Requirements
    kycAmlCleared: true,
    sanctionsScreened: true,
    pepCheck: false,

    // Investor Type
    retailInvestor: false,
    institutional: false,
    accreditedInvestor: false,
    qualifiedPurchaser: false,
    specializedInvestor: false,

    // Token Lock-ups
    initialHoldingPeriod: true,
    holdingPeriodMonths: "12",

    // Currency-Pegged Token options
    mintBurnEnabled: false,
    fixedExchangeRate: false,
    issuerControlledSupply: false,

    // Asset-Backed Token options
    redemptionEnabled: false,
    redemptionWindowEnabled: false,
    externalCustodianRef: false,

    // Security Token options
    securityShares: false,
    securityBonds: false,
    securityFundUnits: false,

    // Corporate Actions
    dividends: false,
    stockPayments: false,
    capitalCalls: false,

    // Distribution Schedule
    distributionSchedule: "Monthly",

    // Trading Fees
    fees: "0.5",
  });

  // Load asset data when modal opens
  useEffect(() => {
    if (asset && open) {
      setFormData({
        assetName: asset.name || "",
        tokenSymbol: asset.symbol || "",
        totalSupply: asset.totalSupply?.toString() || "",
        decimals: asset.decimals || "18",
        assetTokenType:
          asset.assetTokenType || asset.type || "Asset-Backed Token",
        underlyingAssetDescription: asset.underlyingAssetDescription || "",
        unitedStates: asset.unitedStates ?? true,
        kycAmlCleared: asset.kycAmlCleared ?? true,
        sanctionsScreened: asset.sanctionsScreened ?? true,
        pepCheck: asset.pepCheck ?? false,
        retailInvestor: asset.retailInvestor ?? false,
        institutional: asset.institutional ?? false,
        accreditedInvestor: asset.accreditedInvestor ?? false,
        qualifiedPurchaser: asset.qualifiedPurchaser ?? false,
        specializedInvestor: asset.specializedInvestor ?? false,
        initialHoldingPeriod: asset.initialHoldingPeriod ?? false,
        holdingPeriodMonths: asset.holdingPeriodMonths || "12",
        mintBurnEnabled: asset.mintBurnEnabled ?? false,
        fixedExchangeRate: asset.fixedExchangeRate ?? false,
        issuerControlledSupply: asset.issuerControlledSupply ?? false,
        redemptionEnabled: asset.redemptionEnabled ?? false,
        redemptionWindowEnabled: asset.redemptionWindowEnabled ?? false,
        externalCustodianRef: asset.externalCustodianRef ?? false,
        securityShares: asset.securityShares ?? false,
        securityBonds: asset.securityBonds ?? false,
        securityFundUnits: asset.securityFundUnits ?? false,
        dividends: asset.dividends ?? false,
        stockPayments: asset.stockPayments ?? false,
        capitalCalls: asset.capitalCalls ?? false,
        distributionSchedule: asset.distributionSchedule || "Monthly",
        fees: asset.fees?.toString() || "0.5",
      });
      setActiveTab("asset-details");
    }
  }, [asset, open]);

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Validation for Asset Details tab
  const isAssetDetailsValid = () => {
    return (
      formData.assetName.trim() !== "" &&
      formData.tokenSymbol.trim() !== "" &&
      formData.totalSupply.trim() !== "" &&
      formData.decimals.trim() !== "" &&
      formData.assetTokenType.trim() !== "" &&
      formData.underlyingAssetDescription.trim() !== ""
    );
  };

  // Validation for Compliance Policy tab
  const isComplianceValid = () => {
    if (!isAssetDetailsValid()) return false;

    const hasJurisdiction = formData.unitedStates;
    const hasBaseRequirements =
      formData.kycAmlCleared || formData.sanctionsScreened || formData.pepCheck;
    const hasInvestorType =
      formData.retailInvestor ||
      formData.institutional ||
      formData.accreditedInvestor ||
      formData.qualifiedPurchaser ||
      formData.specializedInvestor;

    return hasJurisdiction && hasBaseRequirements && hasInvestorType;
  };

  const handleNextToCompliance = () => {
    if (isAssetDetailsValid()) {
      setActiveTab("compliance");
    }
  };

  const handleNextToIssue = () => {
    if (isComplianceValid()) {
      setActiveTab("issue");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Asset Updated:", formData);
    onOpenChange(false);
    setActiveTab("asset-details");
  };

  if (!asset) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="sm:max-w-[900px] max-h-[90vh] overflow-y-auto"
        onInteractOutside={(e) => e.preventDefault()}
        onEscapeKeyDown={(e) => e.preventDefault()}
      >
        <DialogHeader>
          <DialogTitle>Update Asset</DialogTitle>
          <DialogDescription>
            Modify the configuration and compliance policy for this tokenized
            asset.
          </DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="asset-details">
              1. Configure Your Asset
            </TabsTrigger>
            <TabsTrigger value="compliance" disabled={!isAssetDetailsValid()}>
              2. Compliance Policy
            </TabsTrigger>
            <TabsTrigger value="issue" disabled={!isComplianceValid()}>
              3. Review & Update
            </TabsTrigger>
          </TabsList>

          {/* Asset Details Tab */}
          <TabsContent value="asset-details" className="space-y-6 mt-6">
            <div className="space-y-4">
              {/* Asset Name */}
              <div>
                <Label htmlFor="assetName">Asset Name</Label>
                <Input
                  id="assetName"
                  value={formData.assetName}
                  onChange={(e) =>
                    handleInputChange("assetName", e.target.value)
                  }
                  placeholder="Demo Real Estate Income Fund"
                  className="mt-1"
                />
              </div>

              {/* Token Symbol, Total Supply, Decimals */}
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="tokenSymbol">Token Symbol</Label>
                  <Input
                    id="tokenSymbol"
                    value={formData.tokenSymbol}
                    onChange={(e) =>
                      handleInputChange("tokenSymbol", e.target.value)
                    }
                    placeholder="TMX_DEMO"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="totalSupply">Total Supply</Label>
                  <Input
                    id="totalSupply"
                    type="number"
                    value={formData.totalSupply}
                    onChange={(e) =>
                      handleInputChange("totalSupply", e.target.value)
                    }
                    placeholder="10,000,000"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="decimals">Decimals</Label>
                  <Input
                    id="decimals"
                    type="number"
                    value={formData.decimals}
                    onChange={(e) =>
                      handleInputChange("decimals", e.target.value)
                    }
                    placeholder="18"
                    className="mt-1"
                  />
                </div>
              </div>

              {/* Trading Fees */}
              <div>
                <Label htmlFor="fees">Trading Fees (%)</Label>
                <Input
                  id="fees"
                  type="number"
                  step="0.01"
                  value={formData.fees}
                  onChange={(e) => handleInputChange("fees", e.target.value)}
                  placeholder="0.5"
                  className="mt-1"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Fees charged by issuer when the asset is traded
                </p>
              </div>

              {/* Asset Token Type */}
              <div>
                <Label htmlFor="assetTokenType">Asset Token Type</Label>
                <Select
                  value={formData.assetTokenType}
                  onValueChange={(value) =>
                    handleInputChange("assetTokenType", value)
                  }
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select asset token type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Currency-Pegged Token">
                      Currency-Pegged Token
                    </SelectItem>
                    <SelectItem value="Asset-Backed Token">
                      Asset-Backed Token
                    </SelectItem>
                    <SelectItem value="Securities Token">
                      Securities Token
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Underlying Asset Description */}
              <div>
                <Label htmlFor="underlyingAssetDescription">
                  Underlying Asset Description
                </Label>
                <textarea
                  id="underlyingAssetDescription"
                  className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 mt-1"
                  value={formData.underlyingAssetDescription}
                  onChange={(e) =>
                    handleInputChange(
                      "underlyingAssetDescription",
                      e.target.value
                    )
                  }
                  placeholder="Portfolio of commercial properties in North America..."
                />
              </div>
            </div>

            <DialogFooter>
              <Button
                type="button"
                onClick={handleNextToCompliance}
                disabled={!isAssetDetailsValid()}
              >
                Next
              </Button>
            </DialogFooter>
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
                  <div className="flex items-center space-x-2 mt-2">
                    <Checkbox
                      id="unitedStates"
                      checked={formData.unitedStates}
                      onCheckedChange={(checked) =>
                        handleInputChange("unitedStates", checked as boolean)
                      }
                    />
                    <Label
                      htmlFor="unitedStates"
                      className="text-sm font-normal"
                    >
                      United States
                    </Label>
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
                  <div className="space-y-2 mt-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="kycAmlCleared"
                        checked={formData.kycAmlCleared}
                        onCheckedChange={(checked) =>
                          handleInputChange("kycAmlCleared", checked as boolean)
                        }
                      />
                      <Label
                        htmlFor="kycAmlCleared"
                        className="text-sm font-normal"
                      >
                        KYC/AML Cleared (USA Verified)
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="sanctionsScreened"
                        checked={formData.sanctionsScreened}
                        onCheckedChange={(checked) =>
                          handleInputChange(
                            "sanctionsScreened",
                            checked as boolean
                          )
                        }
                      />
                      <Label
                        htmlFor="sanctionsScreened"
                        className="text-sm font-normal"
                      >
                        Sanctions Screened (USA Verified)
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="pepCheck"
                        checked={formData.pepCheck}
                        onCheckedChange={(checked) =>
                          handleInputChange("pepCheck", checked as boolean)
                        }
                      />
                      <Label htmlFor="pepCheck" className="text-sm font-normal">
                        Politically Exposed Person (PEP) Check
                      </Label>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 pt-3">
                  <Label className="text-sm font-medium">
                    Investor Type & Sophistication (select one or more):
                  </Label>
                  <div className="space-y-2 mt-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="retailInvestor"
                        checked={formData.retailInvestor}
                        onCheckedChange={(checked) =>
                          handleInputChange(
                            "retailInvestor",
                            checked as boolean
                          )
                        }
                      />
                      <Label
                        htmlFor="retailInvestor"
                        className="text-sm font-normal"
                      >
                        Retail Investor
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="institutional"
                        checked={formData.institutional}
                        onCheckedChange={(checked) =>
                          handleInputChange("institutional", checked as boolean)
                        }
                      />
                      <Label
                        htmlFor="institutional"
                        className="text-sm font-normal"
                      >
                        Institutional
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="accreditedInvestor"
                        checked={formData.accreditedInvestor}
                        onCheckedChange={(checked) =>
                          handleInputChange(
                            "accreditedInvestor",
                            checked as boolean
                          )
                        }
                      />
                      <Label
                        htmlFor="accreditedInvestor"
                        className="text-sm font-normal"
                      >
                        Accredited Investor
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="qualifiedPurchaser"
                        checked={formData.qualifiedPurchaser}
                        onCheckedChange={(checked) =>
                          handleInputChange(
                            "qualifiedPurchaser",
                            checked as boolean
                          )
                        }
                      />
                      <Label
                        htmlFor="qualifiedPurchaser"
                        className="text-sm font-normal"
                      >
                        Qualified Purchaser
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="specializedInvestor"
                        checked={formData.specializedInvestor}
                        onCheckedChange={(checked) =>
                          handleInputChange(
                            "specializedInvestor",
                            checked as boolean
                          )
                        }
                      />
                      <Label
                        htmlFor="specializedInvestor"
                        className="text-sm font-normal"
                      >
                        Sophisticated Investor (Country-specific definitions
                        apply)
                      </Label>
                    </div>
                  </div>
                </div>
              </div>

              {/* Token Lock-ups & Holding Periods */}
              <div className="space-y-4">
                <h3 className="font-semibold text-sm">
                  TOKEN LOCK-UPS & HOLDING PERIODS
                </h3>
                <div className="flex items-start space-x-2">
                  <Checkbox
                    id="initialHoldingPeriod"
                    checked={formData.initialHoldingPeriod}
                    onCheckedChange={(checked) =>
                      handleInputChange(
                        "initialHoldingPeriod",
                        checked as boolean
                      )
                    }
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <Label
                      htmlFor="initialHoldingPeriod"
                      className="text-sm font-normal"
                    >
                      Initial Holding Period (optional)
                    </Label>
                    {formData.initialHoldingPeriod && (
                      <div className="flex items-center space-x-2 mt-2 ml-4">
                        <Label className="text-xs">Months:</Label>
                        <Input
                          type="number"
                          value={formData.holdingPeriodMonths}
                          onChange={(e) =>
                            handleInputChange(
                              "holdingPeriodMonths",
                              e.target.value
                            )
                          }
                          className="w-20"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Dynamic sections based on asset type */}
              {formData.assetTokenType === "Currency-Pegged Token" && (
                <div className="space-y-4 border-t pt-6">
                  <div className="space-y-3">
                    <Label className="text-sm font-medium">
                      Asset Functions:
                    </Label>
                    <div className="space-y-2 mt-2">
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="mintBurnEnabled"
                          checked={formData.mintBurnEnabled}
                          onCheckedChange={(checked) =>
                            handleInputChange(
                              "mintBurnEnabled",
                              checked as boolean
                            )
                          }
                        />
                        <Label
                          htmlFor="mintBurnEnabled"
                          className="text-sm font-normal"
                        >
                          Mint & Burn Enabled
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="fixedExchangeRate"
                          checked={formData.fixedExchangeRate}
                          onCheckedChange={(checked) =>
                            handleInputChange(
                              "fixedExchangeRate",
                              checked as boolean
                            )
                          }
                        />
                        <Label
                          htmlFor="fixedExchangeRate"
                          className="text-sm font-normal"
                        >
                          Fixed Exchange Rate
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="issuerControlledSupply"
                          checked={formData.issuerControlledSupply}
                          onCheckedChange={(checked) =>
                            handleInputChange(
                              "issuerControlledSupply",
                              checked as boolean
                            )
                          }
                        />
                        <Label
                          htmlFor="issuerControlledSupply"
                          className="text-sm font-normal"
                        >
                          Issuer-Controlled Supply
                        </Label>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {formData.assetTokenType === "Asset-Backed Token" && (
                <div className="space-y-4 border-t pt-6">
                  <div className="space-y-3">
                    <Label className="text-sm font-medium">
                      Asset Functions:
                    </Label>
                    <div className="space-y-2 mt-2">
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="redemptionEnabled"
                          checked={formData.redemptionEnabled}
                          onCheckedChange={(checked) =>
                            handleInputChange(
                              "redemptionEnabled",
                              checked as boolean
                            )
                          }
                        />
                        <Label
                          htmlFor="redemptionEnabled"
                          className="text-sm font-normal"
                        >
                          Redemption Enabled
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="redemptionWindowEnabled"
                          checked={formData.redemptionWindowEnabled}
                          onCheckedChange={(checked) =>
                            handleInputChange(
                              "redemptionWindowEnabled",
                              checked as boolean
                            )
                          }
                        />
                        <Label
                          htmlFor="redemptionWindowEnabled"
                          className="text-sm font-normal"
                        >
                          Redemption Window Enabled
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="externalCustodianRef"
                          checked={formData.externalCustodianRef}
                          onCheckedChange={(checked) =>
                            handleInputChange(
                              "externalCustodianRef",
                              checked as boolean
                            )
                          }
                        />
                        <Label
                          htmlFor="externalCustodianRef"
                          className="text-sm font-normal"
                        >
                          External Custodian Reference
                        </Label>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {formData.assetTokenType === "Securities Token" && (
                <div className="space-y-4 border-t pt-6">
                  <div className="space-y-3">
                    <Label className="text-sm font-medium">
                      Asset Functions:
                    </Label>
                    <div className="space-y-2 mt-2">
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="securityShares"
                          checked={formData.securityShares}
                          onCheckedChange={(checked) =>
                            handleInputChange(
                              "securityShares",
                              checked as boolean
                            )
                          }
                        />
                        <Label
                          htmlFor="securityShares"
                          className="text-sm font-normal"
                        >
                          Shares / Equity
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="securityBonds"
                          checked={formData.securityBonds}
                          onCheckedChange={(checked) =>
                            handleInputChange(
                              "securityBonds",
                              checked as boolean
                            )
                          }
                        />
                        <Label
                          htmlFor="securityBonds"
                          className="text-sm font-normal"
                        >
                          Bonds / Debt
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="securityFundUnits"
                          checked={formData.securityFundUnits}
                          onCheckedChange={(checked) =>
                            handleInputChange(
                              "securityFundUnits",
                              checked as boolean
                            )
                          }
                        />
                        <Label
                          htmlFor="securityFundUnits"
                          className="text-sm font-normal"
                        >
                          Fund Units
                        </Label>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 pt-3">
                    <Label className="text-sm font-medium">
                      Corporate Actions:
                    </Label>
                    <div className="space-y-2 mt-2">
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="dividends"
                          checked={formData.dividends}
                          onCheckedChange={(checked) =>
                            handleInputChange("dividends", checked as boolean)
                          }
                        />
                        <Label
                          htmlFor="dividends"
                          className="text-sm font-normal"
                        >
                          Dividends / Distributions
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="stockPayments"
                          checked={formData.stockPayments}
                          onCheckedChange={(checked) =>
                            handleInputChange(
                              "stockPayments",
                              checked as boolean
                            )
                          }
                        />
                        <Label
                          htmlFor="stockPayments"
                          className="text-sm font-normal"
                        >
                          Stock Payments / Bonus Shares
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="capitalCalls"
                          checked={formData.capitalCalls}
                          onCheckedChange={(checked) =>
                            handleInputChange(
                              "capitalCalls",
                              checked as boolean
                            )
                          }
                        />
                        <Label
                          htmlFor="capitalCalls"
                          className="text-sm font-normal"
                        >
                          Capital Calls
                        </Label>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 pt-3">
                    <Label
                      htmlFor="distributionSchedule"
                      className="text-sm font-medium"
                    >
                      Distribution Schedule
                    </Label>
                    <Select
                      value={formData.distributionSchedule}
                      onValueChange={(value) =>
                        handleInputChange("distributionSchedule", value)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select distribution schedule" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Monthly">Monthly</SelectItem>
                        <SelectItem value="Quarterly">Quarterly</SelectItem>
                        <SelectItem value="Semi-Annual">Semi-Annual</SelectItem>
                        <SelectItem value="Annual">Annual</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}
            </div>

            <DialogFooter className="flex justify-between">
              <Button
                type="button"
                variant="outline"
                onClick={() => setActiveTab("asset-details")}
              >
                Back
              </Button>
              <Button
                type="button"
                onClick={handleNextToIssue}
                disabled={!isComplianceValid()}
              >
                Next
              </Button>
            </DialogFooter>
          </TabsContent>

          {/* Review & Update Tab */}
          <TabsContent value="issue" className="space-y-6 mt-6">
            <div className="space-y-6">
              {/* Asset Configuration Summary */}
              <div className="space-y-3">
                <h3 className="font-semibold">Asset Configuration</h3>
                <div className="border rounded-lg p-4 space-y-3">
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label className="text-xs text-muted-foreground">
                        Asset Name
                      </Label>
                      <p className="text-sm font-medium mt-1">
                        {formData.assetName}
                      </p>
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground">
                        Token Symbol
                      </Label>
                      <p className="text-sm font-mono mt-1">
                        {formData.tokenSymbol}
                      </p>
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground">
                        Type
                      </Label>
                      <p className="text-sm mt-1">{formData.assetTokenType}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label className="text-xs text-muted-foreground">
                        Total Supply
                      </Label>
                      <p className="text-sm mt-1">
                        {parseFloat(formData.totalSupply).toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground">
                        Decimals
                      </Label>
                      <p className="text-sm mt-1">{formData.decimals}</p>
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground">
                        Trading Fees
                      </Label>
                      <p className="text-sm mt-1">{formData.fees}%</p>
                    </div>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">
                      Description
                    </Label>
                    <p className="text-sm mt-1 text-muted-foreground">
                      {formData.underlyingAssetDescription}
                    </p>
                  </div>
                </div>
              </div>

              {/* Compliance Policy Summary */}
              <div className="space-y-3">
                <h3 className="font-semibold">Compliance Policy</h3>
                <div className="border rounded-lg p-4 space-y-4">
                  <div>
                    <Label className="text-xs text-muted-foreground">
                      Policy ID
                    </Label>
                    <p className="text-sm font-medium mt-1">
                      {formData.tokenSymbol.toLowerCase()}_v1
                    </p>
                  </div>

                  <div>
                    <Label className="text-xs text-muted-foreground">
                      Allowed Jurisdictions
                    </Label>
                    <div className="flex gap-2 mt-1">
                      {formData.unitedStates && (
                        <Badge variant="secondary">United States</Badge>
                      )}
                    </div>
                  </div>

                  <div>
                    <Label className="text-xs text-muted-foreground">
                      Base Requirements
                    </Label>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {formData.kycAmlCleared && (
                        <Badge variant="secondary">KYC/AML Cleared</Badge>
                      )}
                      {formData.sanctionsScreened && (
                        <Badge variant="secondary">Sanctions Screened</Badge>
                      )}
                      {formData.pepCheck && (
                        <Badge variant="secondary">PEP Check</Badge>
                      )}
                    </div>
                  </div>

                  {(formData.retailInvestor ||
                    formData.institutional ||
                    formData.accreditedInvestor ||
                    formData.qualifiedPurchaser ||
                    formData.specializedInvestor) && (
                    <div>
                      <Label className="text-xs text-muted-foreground">
                        Investor Types
                      </Label>
                      <div className="flex flex-wrap gap-2 mt-1">
                        {formData.retailInvestor && (
                          <Badge variant="secondary">Retail</Badge>
                        )}
                        {formData.institutional && (
                          <Badge variant="secondary">Institutional</Badge>
                        )}
                        {formData.accreditedInvestor && (
                          <Badge variant="secondary">Accredited</Badge>
                        )}
                        {formData.qualifiedPurchaser && (
                          <Badge variant="secondary">Qualified Purchaser</Badge>
                        )}
                        {formData.specializedInvestor && (
                          <Badge variant="secondary">Sophisticated</Badge>
                        )}
                      </div>
                    </div>
                  )}

                  {formData.initialHoldingPeriod && (
                    <div>
                      <Label className="text-xs text-muted-foreground">
                        Holding Period
                      </Label>
                      <p className="text-sm mt-1">
                        {formData.holdingPeriodMonths} months
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Dynamic Asset Functions */}
              {(formData.mintBurnEnabled ||
                formData.fixedExchangeRate ||
                formData.issuerControlledSupply ||
                formData.redemptionEnabled ||
                formData.redemptionWindowEnabled ||
                formData.externalCustodianRef ||
                formData.securityShares ||
                formData.securityBonds ||
                formData.securityFundUnits ||
                formData.dividends ||
                formData.stockPayments ||
                formData.capitalCalls) && (
                <div className="space-y-3">
                  <h3 className="font-semibold">Asset Functions</h3>
                  <div className="border rounded-lg p-4 space-y-4">
                    {formData.assetTokenType === "Currency-Pegged Token" && (
                      <div className="flex flex-wrap gap-2">
                        {formData.mintBurnEnabled && (
                          <Badge variant="outline">Mint & Burn Enabled</Badge>
                        )}
                        {formData.fixedExchangeRate && (
                          <Badge variant="outline">Fixed Exchange Rate</Badge>
                        )}
                        {formData.issuerControlledSupply && (
                          <Badge variant="outline">
                            Issuer-Controlled Supply
                          </Badge>
                        )}
                      </div>
                    )}

                    {formData.assetTokenType === "Asset-Backed Token" && (
                      <div className="flex flex-wrap gap-2">
                        {formData.redemptionEnabled && (
                          <Badge variant="outline">Redemption Enabled</Badge>
                        )}
                        {formData.redemptionWindowEnabled && (
                          <Badge variant="outline">Redemption Window</Badge>
                        )}
                        {formData.externalCustodianRef && (
                          <Badge variant="outline">External Custodian</Badge>
                        )}
                      </div>
                    )}

                    {formData.assetTokenType === "Securities Token" && (
                      <div className="space-y-3">
                        <div>
                          <Label className="text-xs text-muted-foreground">
                            Security Type
                          </Label>
                          <div className="flex flex-wrap gap-2 mt-1">
                            {formData.securityShares && (
                              <Badge variant="outline">Shares / Equity</Badge>
                            )}
                            {formData.securityBonds && (
                              <Badge variant="outline">Bonds / Debt</Badge>
                            )}
                            {formData.securityFundUnits && (
                              <Badge variant="outline">Fund Units</Badge>
                            )}
                          </div>
                        </div>
                        <div>
                          <Label className="text-xs text-muted-foreground">
                            Corporate Actions
                          </Label>
                          <div className="flex flex-wrap gap-2 mt-1">
                            {formData.dividends && (
                              <Badge variant="outline">Dividends</Badge>
                            )}
                            {formData.stockPayments && (
                              <Badge variant="outline">Stock Payments</Badge>
                            )}
                            {formData.capitalCalls && (
                              <Badge variant="outline">Capital Calls</Badge>
                            )}
                          </div>
                        </div>
                        {(formData.dividends || formData.stockPayments) && (
                          <div>
                            <Label className="text-xs text-muted-foreground">
                              Distribution Schedule
                            </Label>
                            <p className="text-sm mt-1">
                              {formData.distributionSchedule}
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <DialogFooter className="flex justify-between">
              <Button
                type="button"
                variant="outline"
                onClick={() => setActiveTab("compliance")}
              >
                Back
              </Button>
              <Button type="button" onClick={handleSubmit}>
                Update Token
              </Button>
            </DialogFooter>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
