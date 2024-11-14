"use client";

import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Table, TableBody, TableRow, TableCell } from "./ui/table";
import Link from "next/link";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

export default function CustomersForReview() {
  const data = [
    {
      email: "josh@gmail.com",
      date: "01/23/2024",
    },
    {
      email: "william@demo.com",
      date: "11/03/2024",
    },
    {
      email: "chris@example.com",
      date: "04/12/2024",
    },
    {
      email: "kenneth@yahoo.com",
      date: "02/09/2024",
    },
    {
      email: "dev@vercel.com",
      date: "08/21/2022",
    },
  ];
  return (
    <Card className="max-w-3xl w-full">
      <CardContent className="w-full">
        <Tabs defaultValue="FR">
          <CardHeader className="w-full flex flex-row items-center justify-between px-0">
            <CardTitle>Customers For Review</CardTitle>
            <TabsList>
              <TabsTrigger value="FR" title="Users for review">
                For Review
              </TabsTrigger>
              <TabsTrigger value="OR" title="Users review in progress">
                On Review
              </TabsTrigger>
            </TabsList>
          </CardHeader>
          <TabsContent value="FR">
            <Table>
              <TableBody>
                {data.map((item, index) => (
                  <TableRow key={`FR-${index}`}>
                    <TableCell className="font-medium">
                      <p className="font-semibold">{item.email}</p>
                      <p className="text-xs text-gray-700">{item.date}</p>
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge variant="default">For Review</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <div className="w-full">
              <Button
                className="float-right"
                asChild
                variant={"outline"}
                size={"sm"}
              >
                <Link href="/">See All</Link>
              </Button>
            </div>
          </TabsContent>
          <TabsContent value="OR">
            <Table>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium text-center">
                    <p className="font-semibold">No available items</p>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
