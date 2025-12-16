"use client";

import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Table, TableBody, TableRow, TableCell } from "./ui/table";
import Link from "next/link";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

export default function CustomersForReview() {
  const approved = [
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
  const pending = [
    {
      email: "marie@gmail.com",
      date: "03/15/2024",
    },
    {
      email: "aldo@example.com",
      date: "05/10/2024",
    },
    {
      email: "bruno@gmail.com",
      date: "12/01/2023",
    },
  ];
  return (
    <Card className="max-w-3xl w-full">
      <CardContent className="w-full">
        <Tabs defaultValue="pending">
          <CardHeader className="w-full flex flex-col md:flex-row items-center justify-between px-0">
            <CardTitle className="mb-5 sm:mb-3">
              Investor Onboarding & Compliance
            </CardTitle>
            <TabsList className="flex-col py-10 sm:flex-row sm:py-0">
              <TabsTrigger value="pending" title="Users for review">
                Pending Review
              </TabsTrigger>
              <TabsTrigger value="approved" title="Users for review">
                Approved
              </TabsTrigger>
              <TabsTrigger value="restricted" title="Users review in progress">
                Restricted
              </TabsTrigger>
            </TabsList>
          </CardHeader>

          <TabsContent value="pending">
            <Table>
              <TableBody>
                {pending.map((item, index) => (
                  <TableRow key={`restricted-${index}`}>
                    <TableCell className="font-medium">
                      <p className="font-semibold">{item.email}</p>
                      <p className="text-xs text-gray-700">{item.date}</p>
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge variant="secondary">Pending</Badge>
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

          <TabsContent value="approved">
            <Table>
              <TableBody>
                {approved.map((item, index) => (
                  <TableRow key={`approved-${index}`}>
                    <TableCell className="font-medium">
                      <p className="font-semibold">{item.email}</p>
                      <p className="text-xs text-gray-700">{item.date}</p>
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge variant="default">Approved</Badge>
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

          <TabsContent value="restricted">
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
