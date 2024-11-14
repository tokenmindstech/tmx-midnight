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
  const [selected, setSelected] = useState<"currency" | "asset">("currency");
  const currencyValues = [
    {
      name: "Token A",
      fv: 1,
      fc: 2,
      pv: 4,
      pc: 4,
    },
    {
      name: "Token B",
      fv: 4,
      fc: 2,
      pv: 5,
      pc: 3,
    },
    {
      name: "Token C",
      fv: 2,
      fc: 2,
      pv: 5,
      pc: 4,
    },
    {
      name: "Token D",
      fv: 2,
      fc: 3,
      pv: 1,
      pc: 5,
    },
    {
      name: "Token E",
      fv: 3,
      fc: 5,
      pv: 4,
      pc: 1,
    },
  ];
  const assetValues = [
    {
      name: "Token X",
      fv: 4,
      fc: 2,
      pv: 3,
      pc: 1,
    },
    {
      name: "Token Y",
      fv: 5,
      fc: 1,
      pv: 5,
      pc: 4,
    },
    {
      name: "Token Z",
      fv: 5,
      fc: 2,
      pv: 4,
      pc: 1,
    },
    {
      name: "Token XA",
      fv: 3,
      fc: 5,
      pv: 1,
      pc: 3,
    },
    {
      name: "Token YB",
      fv: 2,
      fc: 2,
      pv: 1,
      pc: 5,
    },
  ];
  return (
    <Card className="w-full max-w-4xl">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Top 5 Daily Volume (USD)</CardTitle>
        <Select
          defaultValue="currency"
          onValueChange={(value) =>
            value === "currency"
              ? setSelected("currency")
              : setSelected("asset")
          }
        >
          <SelectTrigger className="w-[180px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="currency">Currency Pegged</SelectItem>
            <SelectItem value="asset">Asset Pegged</SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent className="w-full h-[200px]">
        <ResponsiveContainer>
          <BarChart
            data={selected === "currency" ? currencyValues : assetValues}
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
            <Bar dataKey="fv" fill="#6AAF84" />
            <Bar dataKey="fc" fill="#88D8A6" />
            <Bar dataKey="pv" fill="#D77B7B" />
            <Bar dataKey="pc" fill="#DEC0C0" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
