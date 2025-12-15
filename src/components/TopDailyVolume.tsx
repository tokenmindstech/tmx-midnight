"use client";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";

export default function TopDailyVolume() {
  const [selected, setSelected] = useState<
    "currency" | "asset" | "securities" | "funds"
  >("currency");

  const currencyValues = [
    {
      name: "Token A",
      transferVolume: 1,
      liquidityActivity: 2,
      redemptionActivity: 4,
    },
    {
      name: "Token B",
      transferVolume: 3,
      liquidityActivity: 5,
      redemptionActivity: 2,
    },
    {
      name: "Token C",
      transferVolume: 2,
      liquidityActivity: 3,
      redemptionActivity: 1,
    },
    {
      name: "Token D",
      transferVolume: 4,
      liquidityActivity: 1,
      redemptionActivity: 5,
    },
  ];
  const assetValues = [
    {
      name: "Token E",
      transferVolume: 1,
      liquidityActivity: 2,
      redemptionActivity: 4,
    },
    {
      name: "Token F",
      transferVolume: 3,
      liquidityActivity: 4,
      redemptionActivity: 1,
    },
    {
      name: "Token G",
      transferVolume: 2,
      liquidityActivity: 3,
      redemptionActivity: 4,
    },
    {
      name: "Token H",
      transferVolume: 1,
      liquidityActivity: 6,
      redemptionActivity: 3,
    },
  ];
  const securitiesValue = [
    {
      name: "Token I",
      transferVolume: 6,
      liquidityActivity: 2,
      redemptionActivity: 10,
    },
    {
      name: "Token J",
      transferVolume: 10,
      liquidityActivity: 15,
      redemptionActivity: 24,
    },
    {
      name: "Token K",
      transferVolume: 8,
      liquidityActivity: 12,
      redemptionActivity: 15,
    },
    {
      name: "Token L",
      transferVolume: 10,
      liquidityActivity: 4,
      redemptionActivity: 15,
    },
  ];
  const fundsValues = [
    {
      name: "Token M",
      transferVolume: 7,
      liquidityActivity: 14,
      redemptionActivity: 21,
    },
    {
      name: "Token N",
      transferVolume: 3,
      liquidityActivity: 4,
      redemptionActivity: 12,
    },
    {
      name: "Token O",
      transferVolume: 5,
      liquidityActivity: 15,
      redemptionActivity: 30,
    },
    {
      name: "Token P",
      transferVolume: 4,
      liquidityActivity: 12,
      redemptionActivity: 20,
    },
  ];

  return (
    <Card className="w-full max-w-4xl">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>DeFi Trading Volume</CardTitle>
        <Select
          defaultValue="currency"
          onValueChange={(value) =>
            setSelected(value as "currency" | "asset" | "securities" | "funds")
          }
        >
          <SelectTrigger className="w-[180px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="currency">Currency Pegged</SelectItem>
            <SelectItem value="asset">
              Asset-Backed (Commodities, Real Estate, etc.)
            </SelectItem>
            <SelectItem value="securities">
              Securities (Shares / Bonds)
            </SelectItem>
            <SelectItem value="funds">Fund Units</SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent className="w-full h-[200px]">
        <ResponsiveContainer>
          <BarChart
            data={
              selected === "currency"
                ? currencyValues
                : selected === "asset"
                ? assetValues
                : selected === "securities"
                ? securitiesValue
                : fundsValues
            }
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis
              tickFormatter={(value) => `${value}`}
              domain={[0, 5]}
              ticks={[0, 1, 2, 3, 4, 5]}
              type="number"
            />
            <Legend verticalAlign="top" />
            <Tooltip formatter={(value) => `${value}`} />
            <Bar dataKey="transferVolume" fill="#6AAF84" />
            <Bar dataKey="liquidityActivity" fill="#88D8A6" />
            <Bar dataKey="redemptionActivity" fill="#D77B7B" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
