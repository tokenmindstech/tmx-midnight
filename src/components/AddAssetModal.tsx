"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Plus } from "lucide-react";

export default function AddAssetModal() {
  const [open, setOpen] = useState(false);

  // Pre-filled dummy data for simulation
  const [formData, setFormData] = useState({
    address: "123 Main Street",
    city: "San Francisco",
    state: "CA",
    zipCode: "94102",
    totalValue: "750000",
    tokenPrice: "100",
    apy: "7.5",
    annualReturn: "6.2",
    rentalYield: "5.1",
    monthlyRent: "3200",
    minimumInvestment: "100",
    distributionFrequency: "Monthly",
    investmentType: "Tokenized Equity",
    propertyType: "Single Family",
    verified: true,
    rentalGuaranteed: false,
    bedrooms: "3",
    bathrooms: "2",
    squareFeet: "1850",
    yearBuilt: "2020",
    image: "/assets/property-1.jpg",
    status: "Available Now",
    description:
      "Beautiful modern home with premium finishes and stunning city views. Perfect for both investors and residents looking for quality and location.",
  });

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate adding the asset
    console.log("New Asset Added:", formData);

    // Close the modal
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="mb-4">
          <Plus className="mr-2 h-4 w-4" />
          Add Asset
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add New Asset</DialogTitle>
          <DialogDescription>
            Add a new real estate asset to the platform. Fill in all the
            required information below.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Property Location */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Property Location</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="address">Address</Label>
                <Input
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleInputChange("address", e.target.value)}
                  placeholder="Property address"
                />
              </div>
              <div>
                <Label htmlFor="city">City</Label>
                <Input
                  id="city"
                  value={formData.city}
                  onChange={(e) => handleInputChange("city", e.target.value)}
                  placeholder="City"
                />
              </div>
              <div>
                <Label htmlFor="state">State</Label>
                <Input
                  id="state"
                  value={formData.state}
                  onChange={(e) => handleInputChange("state", e.target.value)}
                  placeholder="State"
                />
              </div>
              <div>
                <Label htmlFor="zipCode">Zip Code</Label>
                <Input
                  id="zipCode"
                  value={formData.zipCode}
                  onChange={(e) => handleInputChange("zipCode", e.target.value)}
                  placeholder="Zip code"
                />
              </div>
            </div>
          </div>

          {/* Financial Information */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Financial Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="totalValue">Total Value ($)</Label>
                <Input
                  id="totalValue"
                  type="number"
                  value={formData.totalValue}
                  onChange={(e) =>
                    handleInputChange("totalValue", e.target.value)
                  }
                  placeholder="750000"
                />
              </div>
              <div>
                <Label htmlFor="tokenPrice">Token Price ($)</Label>
                <Input
                  id="tokenPrice"
                  type="number"
                  value={formData.tokenPrice}
                  onChange={(e) =>
                    handleInputChange("tokenPrice", e.target.value)
                  }
                  placeholder="100"
                />
              </div>
              <div>
                <Label htmlFor="apy">APY (%)</Label>
                <Input
                  id="apy"
                  type="number"
                  step="0.1"
                  value={formData.apy}
                  onChange={(e) => handleInputChange("apy", e.target.value)}
                  placeholder="7.5"
                />
              </div>
              <div>
                <Label htmlFor="annualReturn">Annual Return (%)</Label>
                <Input
                  id="annualReturn"
                  type="number"
                  step="0.1"
                  value={formData.annualReturn}
                  onChange={(e) =>
                    handleInputChange("annualReturn", e.target.value)
                  }
                  placeholder="6.2"
                />
              </div>
              <div>
                <Label htmlFor="rentalYield">Rental Yield (%)</Label>
                <Input
                  id="rentalYield"
                  type="number"
                  step="0.1"
                  value={formData.rentalYield}
                  onChange={(e) =>
                    handleInputChange("rentalYield", e.target.value)
                  }
                  placeholder="5.1"
                />
              </div>
              <div>
                <Label htmlFor="monthlyRent">Monthly Rent ($)</Label>
                <Input
                  id="monthlyRent"
                  type="number"
                  value={formData.monthlyRent}
                  onChange={(e) =>
                    handleInputChange("monthlyRent", e.target.value)
                  }
                  placeholder="3200"
                />
              </div>
              <div>
                <Label htmlFor="minimumInvestment">
                  Minimum Investment ($)
                </Label>
                <Input
                  id="minimumInvestment"
                  type="number"
                  value={formData.minimumInvestment}
                  onChange={(e) =>
                    handleInputChange("minimumInvestment", e.target.value)
                  }
                  placeholder="100"
                />
              </div>
            </div>
          </div>

          {/* Investment Details */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Investment Details</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="distributionFrequency">
                  Distribution Frequency
                </Label>
                <Select
                  value={formData.distributionFrequency}
                  onValueChange={(value) =>
                    handleInputChange("distributionFrequency", value)
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select frequency" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Monthly">Monthly</SelectItem>
                    <SelectItem value="Quarterly">Quarterly</SelectItem>
                    <SelectItem value="Annually">Annually</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="investmentType">Investment Type</Label>
                <Select
                  value={formData.investmentType}
                  onValueChange={(value) =>
                    handleInputChange("investmentType", value)
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Tokenized Equity">
                      Tokenized Equity
                    </SelectItem>
                    <SelectItem value="REIT">REIT</SelectItem>
                    <SelectItem value="Direct Ownership">
                      Direct Ownership
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="propertyType">Property Type</Label>
                <Select
                  value={formData.propertyType}
                  onValueChange={(value) =>
                    handleInputChange("propertyType", value)
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select property type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Single Family">Single Family</SelectItem>
                    <SelectItem value="Multi Family">Multi Family</SelectItem>
                    <SelectItem value="Commercial">Commercial</SelectItem>
                    <SelectItem value="Apartment">Apartment</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="status">Status</Label>
                <Select
                  value={formData.status}
                  onValueChange={(value) => handleInputChange("status", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Available Now">Available Now</SelectItem>
                    <SelectItem value="Coming Soon">Coming Soon</SelectItem>
                    <SelectItem value="Sold Out">Sold Out</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Property Details */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Property Details</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="bedrooms">Bedrooms</Label>
                <Input
                  id="bedrooms"
                  type="number"
                  value={formData.bedrooms}
                  onChange={(e) =>
                    handleInputChange("bedrooms", e.target.value)
                  }
                  placeholder="3"
                />
              </div>
              <div>
                <Label htmlFor="bathrooms">Bathrooms</Label>
                <Input
                  id="bathrooms"
                  type="number"
                  step="0.5"
                  value={formData.bathrooms}
                  onChange={(e) =>
                    handleInputChange("bathrooms", e.target.value)
                  }
                  placeholder="2"
                />
              </div>
              <div>
                <Label htmlFor="squareFeet">Square Feet</Label>
                <Input
                  id="squareFeet"
                  type="number"
                  value={formData.squareFeet}
                  onChange={(e) =>
                    handleInputChange("squareFeet", e.target.value)
                  }
                  placeholder="1850"
                />
              </div>
              <div>
                <Label htmlFor="yearBuilt">Year Built</Label>
                <Input
                  id="yearBuilt"
                  type="number"
                  value={formData.yearBuilt}
                  onChange={(e) =>
                    handleInputChange("yearBuilt", e.target.value)
                  }
                  placeholder="2020"
                />
              </div>
              <div>
                <Label htmlFor="image">Property Image URL</Label>
                <Input
                  id="image"
                  value={formData.image}
                  onChange={(e) => handleInputChange("image", e.target.value)}
                  placeholder="/assets/property-1.jpg"
                />
              </div>
            </div>
          </div>

          {/* Property Flags */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Property Features</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="verified"
                  checked={formData.verified}
                  onCheckedChange={(checked) =>
                    handleInputChange("verified", checked as boolean)
                  }
                />
                <Label htmlFor="verified">Verified Property</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="rentalGuaranteed"
                  checked={formData.rentalGuaranteed}
                  onCheckedChange={(checked) =>
                    handleInputChange("rentalGuaranteed", checked as boolean)
                  }
                />
                <Label htmlFor="rentalGuaranteed">Rental Guaranteed</Label>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <textarea
              id="description"
              className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              value={formData.description}
              onChange={(e) => handleInputChange("description", e.target.value)}
              placeholder="Describe the property..."
            />
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit">Add Asset</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
