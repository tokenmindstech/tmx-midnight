"use client";
import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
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

export default function FeePayers() {
  const [selected, setSelected] = useState<"ETH" | "BSC">("ETH");

  const ethData = [
    { name: "Available", value: 400 },
    { name: "Locked", value: 300 },
    { name: "Low Balance", value: 300 },
  ];

  const bscData = [
    { name: "Available", value: 355 },
    { name: "Locked", value: 234 },
    { name: "Low Balance", value: 100 },
  ];
  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

  const RADIAN = Math.PI / 180;
  const renderCustomizedLabel = ({
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
    percent,
  }: {
    cx: number;
    cy: number;
    midAngle: number;
    innerRadius: number;
    outerRadius: number;
    percent: number;
    index: number;
  }) => {
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text
        x={x}
        y={y}
        fill="white"
        textAnchor={x > cx ? "start" : "end"}
        dominantBaseline="central"
        fontSize={12}
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };
  return (
    <Card className="md:max-w-xs w-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Network Fee Accounts</CardTitle>
        <Select
          defaultValue="ETH"
          onValueChange={(value) =>
            value === "ETH" ? setSelected("ETH") : setSelected("BSC")
          }
        >
          <SelectTrigger className="w-20">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ETH">ETH</SelectItem>
            <SelectItem value="BSC">BSC</SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent className="w-full h-[200px]">
        <ResponsiveContainer>
          <PieChart>
            <Tooltip />
            <Legend
              verticalAlign="top"
              wrapperStyle={{ fontSize: "12px" }}
              iconSize={12}
            />
            <Pie
              data={selected === "ETH" ? ethData : bscData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={renderCustomizedLabel}
              outerRadius={70}
              fill="#8884d8"
              dataKey="value"
              legendType="square"
              nameKey={"name"}
            >
              {selected === "ETH"
                ? ethData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                      name={entry.name}
                    />
                  ))
                : bscData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                      name={entry.name}
                    />
                  ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
