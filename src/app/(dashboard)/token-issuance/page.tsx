"use client";

import { useState } from "react";
import { Separator } from "@/components/ui/separator";
import investorItems from "@/lib/constants/investorItems";
import { CheckCircle, Search, Plus } from "lucide-react";

// alias so the rest of the file can keep using `investors`
const investors = investorItems;

type Step = 1 | 2 | 3;

const steps = [
  { id: 1, label: "Token Config" },
  { id: 2, label: "Whitelist" },
  { id: 3, label: "Summary" },
];

const defaultConfig = {
  assetClass: "Equity",
  isin: "US0378331005",
  tokenName: "AAPL Equity Token",
  symbol: "AAPLx",
  totalEquityCap: "10000000",
  initialMintAmount: "10000000",
  securedProducts: "1B",
  parValue: "1.00",
  couponRate: "4.75%",
  couponFrequency: "Semi-annual",
  maturityDate: "30/09/2024",
};

export default function TokenIssuancePage() {
  const [step, setStep] = useState<Step>(1);
  const [config, setConfig] = useState(defaultConfig);
  const [selectedInvestors, setSelectedInvestors] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const toggleInvestor = (id: string) => {
    setSelectedInvestors((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const filteredInvestors = investors.filter(
    (inv) =>
      inv.name.toLowerCase().includes(search.toLowerCase()) ||
      inv.email.toLowerCase().includes(search.toLowerCase())
  );

  if (submitted) {
    return (
      <div className="flex flex-col h-full">
        <div className="flex justify-between items-center">
          <h1 className="font-bold text-3xl">Token Issuance</h1>
        </div>
        <Separator className="my-2" />
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={36} className="text-green-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-800 mb-2">
              Token Issuance Submitted!
            </h2>
            <p className="text-gray-500 text-sm mb-6">
              Your token issuance request has been submitted for approval.
            </p>
            <button
              onClick={() => {
                setStep(1);
                setSubmitted(false);
                setSelectedInvestors([]);
              }}
              className="bg-indigo-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
            >
              Issue Another Token
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      <div className="flex justify-between items-center">
        <h1 className="font-bold text-3xl">Token Issuance</h1>
      </div>
      <Separator className="my-2" />
      <div className="flex-1 p-6 overflow-auto">
        {/* Stepper */}
        <div className="flex items-center gap-0 mb-8 max-w-xl">
          {steps.map((s, i) => (
            <div key={s.id} className="flex items-center">
              <div
                className={`flex items-center gap-2 cursor-pointer ${
                  step >= s.id ? "text-indigo-600" : "text-gray-400"
                }`}
                onClick={() => step > s.id && setStep(s.id as Step)}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold border-2 ${
                    step > s.id
                      ? "bg-indigo-600 border-indigo-600 text-white"
                      : step === s.id
                      ? "border-indigo-600 text-indigo-600 bg-white"
                      : "border-gray-300 text-gray-400 bg-white"
                  }`}
                >
                  {step > s.id ? <CheckCircle size={16} className="text-white" /> : s.id}
                </div>
                <span className={`text-sm font-medium ${step >= s.id ? "text-indigo-600" : "text-gray-400"}`}>
                  {s.label}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div className={`h-0.5 w-12 mx-2 ${step > s.id ? "bg-indigo-600" : "bg-gray-200"}`} />
              )}
            </div>
          ))}
        </div>

        {/* Step 1: Token Config */}
        {step === 1 && (
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm max-w-2xl">
            <div className="px-6 py-5 border-b border-gray-100">
              <h2 className="text-base font-semibold text-gray-800">
                Token Issuance &gt; Token Config
              </h2>
            </div>
            <div className="px-6 py-5 grid grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">
                  Asset Class
                </label>
                <select
                  value={config.assetClass}
                  onChange={(e) => setConfig({ ...config, assetClass: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                >
                  <option>Equity</option>
                  <option>Bond</option>
                  <option>Real Estate</option>
                  <option>Currency-Pegged</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">
                  International Securities Identification Number (ISIN)
                </label>
                <input
                  type="text"
                  value={config.isin}
                  onChange={(e) => setConfig({ ...config, isin: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Token Name</label>
                <input
                  type="text"
                  value={config.tokenName}
                  onChange={(e) => setConfig({ ...config, tokenName: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">
                  Token / Symbol
                </label>
                <input
                  type="text"
                  value={config.symbol}
                  onChange={(e) => setConfig({ ...config, symbol: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">
                  Total Equity Cap (Slot)
                </label>
                <input
                  type="text"
                  value={config.totalEquityCap}
                  onChange={(e) => setConfig({ ...config, totalEquityCap: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
                <p className="text-xs text-indigo-500 mt-1">*Amounts cannot be re-submitted.</p>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">
                  Initial Mint Amount
                </label>
                <input
                  type="text"
                  value={config.initialMintAmount}
                  onChange={(e) => setConfig({ ...config, initialMintAmount: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">
                  Secured Products
                </label>
                <input
                  type="text"
                  value={config.securedProducts}
                  onChange={(e) => setConfig({ ...config, securedProducts: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">
                  Par Value (USD)
                </label>
                <input
                  type="text"
                  value={config.parValue}
                  onChange={(e) => setConfig({ ...config, parValue: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Coupon Rate</label>
                <input
                  type="text"
                  value={config.couponRate}
                  onChange={(e) => setConfig({ ...config, couponRate: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">
                  Coupon Frequency
                </label>
                <select
                  value={config.couponFrequency}
                  onChange={(e) => setConfig({ ...config, couponFrequency: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                >
                  <option>Semi-annual</option>
                  <option>Annual</option>
                  <option>Quarterly</option>
                  <option>Monthly</option>
                </select>
              </div>
              <div className="col-span-2">
                <label className="block text-xs font-medium text-gray-600 mb-1.5">
                  Maturity Date
                </label>
                <input
                  type="text"
                  value={config.maturityDate}
                  onChange={(e) => setConfig({ ...config, maturityDate: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
              </div>
            </div>
            <div className="px-6 pb-6 flex justify-end">
              <button
                onClick={() => setStep(2)}
                className="bg-indigo-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Whitelist */}
        {step === 2 && (
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm max-w-3xl">
            <div className="px-6 py-5 border-b border-gray-100">
              <h2 className="text-base font-semibold text-gray-800">
                Token Issuance &gt; Whitelist
              </h2>
            </div>
            <div className="px-6 pt-5 pb-4 flex items-center gap-3">
              <div className="relative flex-1">
                <Search
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="text"
                  placeholder="Search by party id or institution name..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
              </div>
              <button className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">
                <Plus size={16} />
                ADD INVESTOR
              </button>
            </div>
            <div className="overflow-x-auto px-6">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-700 text-white text-left">
                    <th className="px-4 py-3 font-medium text-xs w-10">
                      <input
                        type="checkbox"
                        className="rounded"
                        checked={selectedInvestors.length === investors.length}
                        onChange={() =>
                          setSelectedInvestors(
                            selectedInvestors.length === investors.length
                              ? []
                              : investors.map((i) => i.id)
                          )
                        }
                      />
                    </th>
                    <th className="px-4 py-3 font-medium text-xs">DATE</th>
                    <th className="px-4 py-3 font-medium text-xs">Investor ID</th>
                    <th className="px-4 py-3 font-medium text-xs">Entity Type</th>
                    <th className="px-4 py-3 font-medium text-xs">Name</th>
                    <th className="px-4 py-3 font-medium text-xs">Email</th>
                    <th className="px-4 py-3 font-medium text-xs">Juridication</th>
                    <th className="px-4 py-3 font-medium text-xs">Verification</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredInvestors.map((inv, i) => (
                    <tr
                      key={inv.id}
                      onClick={() => toggleInvestor(inv.id)}
                      className={`border-t border-gray-100 cursor-pointer transition-colors ${
                        selectedInvestors.includes(inv.id)
                          ? "bg-indigo-50"
                          : i % 2 === 0
                          ? ""
                          : "bg-gray-50"
                      } hover:bg-indigo-50`}
                    >
                      <td className="px-4 py-3">
                        <input
                          type="checkbox"
                          className="rounded"
                          checked={selectedInvestors.includes(inv.id)}
                          onChange={() => toggleInvestor(inv.id)}
                          onClick={(e) => e.stopPropagation()}
                        />
                      </td>
                      <td className="px-4 py-3 text-gray-600">{inv.date}</td>
                      <td className="px-4 py-3 font-mono text-xs text-gray-600">{inv.investorId}</td>
                      <td className="px-4 py-3">
                        <span className="text-xs bg-gray-100 text-gray-700 px-2 py-0.5 rounded">
                          {inv.entityType}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-800 font-medium">{inv.name}</td>
                      <td className="px-4 py-3 text-gray-600">{inv.email}</td>
                      <td className="px-4 py-3 text-gray-600">{inv.country}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`text-xs font-medium px-2 py-0.5 rounded ${
                            inv.verificationType === "KYC Verified"
                              ? "bg-green-50 text-green-700"
                              : "bg-red-50 text-red-600"
                          }`}
                        >
                          {inv.verificationType}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-6 pb-6 pt-4 flex justify-between items-center">
              <p className="text-xs text-gray-500">
                {selectedInvestors.length} investor(s) selected
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setStep(1)}
                  className="border border-gray-300 text-gray-700 px-6 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  className="bg-indigo-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
                >
                  Continue
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Summary */}
        {step === 3 && (
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm max-w-2xl">
            <div className="px-6 py-5 border-b border-gray-100">
              <h2 className="text-base font-semibold text-gray-800">
                Token Issuance &gt; Summary
              </h2>
            </div>
            <div className="px-6 py-5 grid grid-cols-2 gap-x-8 gap-y-4">
              <div>
                <p className="text-xs text-gray-500">Asset Class</p>
                <p className="text-sm font-medium text-gray-800 mt-0.5">{config.assetClass}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">ISIN</p>
                <p className="text-sm font-medium text-gray-800 mt-0.5">{config.isin}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Token Name</p>
                <p className="text-sm font-medium text-gray-800 mt-0.5">{config.tokenName}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Token / Symbol</p>
                <p className="text-sm font-medium text-indigo-600 font-mono mt-0.5">{config.symbol}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Total Equity Cap (Slot)</p>
                <p className="text-sm font-medium text-gray-800 mt-0.5">
                  {parseInt(config.totalEquityCap).toLocaleString()} tokens
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Initial Mint Amount</p>
                <p className="text-sm font-medium text-gray-800 mt-0.5">
                  {parseInt(config.initialMintAmount).toLocaleString()}
                </p>
                <p className="text-xs text-indigo-500 mt-0.5">*Amounts cannot be re-submitted.</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Secured Products</p>
                <p className="text-sm font-medium text-gray-800 mt-0.5">{config.securedProducts}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Par Value (USD)</p>
                <p className="text-sm font-medium text-gray-800 mt-0.5">${config.parValue}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Coupon Rate</p>
                <p className="text-sm font-medium text-gray-800 mt-0.5">{config.couponRate} {config.couponFrequency}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Maturity Date</p>
                <p className="text-sm font-medium text-gray-800 mt-0.5">{config.maturityDate}</p>
              </div>
              <div className="col-span-2 border-t border-gray-100 pt-4">
                <p className="text-xs text-gray-500 mb-2">Whitelisted Investors ({selectedInvestors.length})</p>
                <div className="flex flex-wrap gap-2">
                  {selectedInvestors.length === 0 ? (
                    <span className="text-xs text-gray-400">No investors selected</span>
                  ) : (
                    investors
                      .filter((inv) => selectedInvestors.includes(inv.id))
                      .map((inv) => (
                        <span
                          key={inv.id}
                          className="inline-flex items-center gap-1 text-xs bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-full font-medium"
                        >
                          {inv.name}
                        </span>
                      ))
                  )}
                </div>
              </div>
            </div>
            <div className="px-6 pb-6 flex justify-between">
              <button
                onClick={() => setStep(2)}
                className="border border-gray-300 text-gray-700 px-6 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
              >
                Back
              </button>
              <button
                onClick={() => setSubmitted(true)}
                className="bg-indigo-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
              >
                Submit for Approval
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
