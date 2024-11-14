"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export default function TokenBalances() {
  const cptData = [
    {
      token: {
        title: "TOKEN A",
        subtitle: "1 TOKEN A = 1 USD",
      },
      available: {
        title: "0.00",
        subtitle: "USD 0.00",
      },
      pegged: {
        title: "N/A",
        subtitle: "N/A",
      },
      total: { title: "0.00", subtitle: "USD 0.00" },
    },
    {
      token: {
        title: "TOKEN B",
        subtitle: "1 TOKEN B = 1000 USD",
      },
      available: {
        title: "193.00",
        subtitle: "USD 193,000.00",
      },
      pegged: {
        title: "N/A",
        subtitle: "N/A",
      },
      total: { title: "193.00", subtitle: "USD 193,000.00" },
    },
    {
      token: {
        title: "TOKEN C",
        subtitle: "1 TOKEN C = 1 EUR",
      },
      available: {
        title: "100.00",
        subtitle: "EUR 100.00",
      },
      pegged: {
        title: "N/A",
        subtitle: "N/A",
      },
      total: { title: "100.00", subtitle: "EUR 100.00" },
    },

    {
      token: {
        title: "TOKEN D",
        subtitle: "1 TOKEN D= 0.5 USD",
      },
      available: {
        title: "2,035.00",
        subtitle: "USD 1017.5",
      },
      pegged: {
        title: "N/A",
        subtitle: "N/A",
      },
      total: { title: "2035", subtitle: "USD 1017.5" },
    },
    {
      token: {
        title: "TOKEN E",
        subtitle: "1 TOKEN E = 1 USD",
      },
      available: {
        title: "0.00",
        subtitle: "USD 0.00",
      },
      pegged: {
        title: "N/A",
        subtitle: "N/A",
      },
      total: { title: "0.00", subtitle: "USD 0.00" },
    },
  ];

  const aptData = [
    {
      token: {
        title: "TOKEN X",
        subtitle: "N/A",
      },
      available: {
        title: "0.00",
        subtitle: "USD 0.00",
      },
      pegged: {
        title: "N/A",
        subtitle: "N/A",
      },
      total: { title: "0.00", subtitle: "N/A" },
    },
    {
      token: {
        title: "TOKEN Y",
        subtitle: "N/A",
      },
      available: {
        title: "USD 1,523,000.00",
        subtitle: "N/A",
      },
      pegged: {
        title: "N/A",
        subtitle: "N/A",
      },
      total: { title: "USD 1,523,000.00", subtitle: "N/A" },
    },
    {
      token: {
        title: "TOKEN Z",
        subtitle: "N/A",
      },
      available: {
        title: "100,000.00",
        subtitle: "N/A",
      },
      pegged: {
        title: "N/A",
        subtitle: "N/A",
      },
      total: { title: "100,000.00", subtitle: "N/A" },
    },

    {
      token: {
        title: "TOKEN XA",
        subtitle: "N/A",
      },
      available: {
        title: "2,000,000.00",
        subtitle: "N/A",
      },
      pegged: {
        title: "N/A",
        subtitle: "N/A",
      },
      total: { title: "2,000,000.00", subtitle: "N/A" },
    },
    {
      token: {
        title: "TOKEN YB",
        subtitle: "N/A",
      },
      available: {
        title: "0.00",
        subtitle: "N/A",
      },
      pegged: {
        title: "N/A",
        subtitle: "N/A",
      },
      total: { title: "0.00", subtitle: "N/A" },
    },
  ];
  return (
    <Card className="max-w-4xl w-full">
      <CardContent className="w-full">
        <Tabs defaultValue="CPT">
          <CardHeader className="w-full flex flex-row items-center justify-between px-0">
            <CardTitle>Token Balances</CardTitle>
            <TabsList>
              <TabsTrigger value="CPT" title="Currency Pegged Tokens">
                CPT
              </TabsTrigger>
              <TabsTrigger value="APT" title="Asset Pegged Tokens">
                APT
              </TabsTrigger>
            </TabsList>
          </CardHeader>
          <TabsContent value="CPT">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-1/4">Token</TableHead>
                  <TableHead className="w-1/4 text-right">Available</TableHead>
                  <TableHead className="w-1/4 text-center">Pegged</TableHead>
                  <TableHead className="w-1/4 text-right">Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {cptData.map((data, index) => (
                  <TableRow key={`CPT-${index}`}>
                    <TableCell className="font-medium">
                      <p className="font-semibold">{data.token.title}</p>
                      <p className="text-xs text-gray-700">
                        {data.token.subtitle}
                      </p>
                    </TableCell>
                    <TableCell className="text-right">
                      <p className="font-semibold">{data.available.title}</p>
                      <p className="text-xs text-gray-700">
                        {data.available.subtitle}
                      </p>
                    </TableCell>
                    <TableCell className="text-center">
                      <p className="font-semibold">{data.pegged.title}</p>
                      <p className="text-xs text-gray-700">
                        {data.pegged.subtitle}
                      </p>
                    </TableCell>
                    <TableCell className="text-right">
                      <p className="font-semibold">{data.total.title}</p>
                      <p className="text-xs text-gray-700">
                        {data.total.subtitle}
                      </p>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TabsContent>
          <TabsContent value="APT">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-1/4">Token</TableHead>
                  <TableHead className="w-1/4 text-right">Available</TableHead>
                  <TableHead className="w-1/4 text-center">Pegged</TableHead>
                  <TableHead className="w-1/4 text-right">Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {aptData.map((data, index) => (
                  <TableRow key={`APT-${index}`}>
                    <TableCell className="font-medium">
                      <p className="font-semibold">{data.token.title}</p>
                      <p className="text-xs text-gray-700">
                        {data.token.subtitle}
                      </p>
                    </TableCell>
                    <TableCell className="text-right">
                      <p className="font-semibold">{data.available.title}</p>
                      <p className="text-xs text-gray-700">
                        {data.available.subtitle}
                      </p>
                    </TableCell>
                    <TableCell className="text-center">
                      <p className="font-semibold">{data.pegged.title}</p>
                      <p className="text-xs text-gray-700">
                        {data.pegged.subtitle}
                      </p>
                    </TableCell>
                    <TableCell className="text-right">
                      <p className="font-semibold">{data.total.title}</p>
                      <p className="text-xs text-gray-700">
                        {data.total.subtitle}
                      </p>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
