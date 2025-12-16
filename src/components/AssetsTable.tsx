"use client";

import {
  ColumnDef,
  ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
  VisibilityState,
} from "@tanstack/react-table";
import { Checkbox } from "./ui/checkbox";
import { Button } from "./ui/button";
import { ArrowUpDown, MoreHorizontal } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { useState } from "react";
import assetItems from "@/lib/constants/assetItems";
import { Input } from "./ui/input";
import ViewAssetModal from "./ViewAssetModal";
// import UpdateAssetModal from "./UpdateAssetModal";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Badge } from "./ui/badge";

export default function AssetsTable() {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = useState({});
  const [viewModalOpen, setViewModalOpen] = useState(false);
  // const [updateModalOpen, setUpdateModalOpen] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);

  const handleViewAsset = (asset: Asset) => {
    setSelectedAsset(asset);
    setViewModalOpen(true);
  };

  // const handleUpdateAsset = (asset: Asset) => {
  //   setSelectedAsset(asset);
  //   setUpdateModalOpen(true);
  // };

  const columns: ColumnDef<Asset>[] = [
    {
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected() ||
            (table.getIsSomePageRowsSelected() && "indeterminate")
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
        />
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: "name",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Asset Name
            <ArrowUpDown />
          </Button>
        );
      },
      cell: ({ row }) => {
        return <div className="font-medium">{row.getValue("name")}</div>;
      },
    },
    {
      accessorKey: "symbol",
      header: "Symbol",
      cell: ({ row }) => {
        return (
          <div className="font-mono text-sm">{row.getValue("symbol")}</div>
        );
      },
    },
    {
      accessorKey: "refId",
      header: "Underlying Asset Ref ID",
      cell: ({ row }) => {
        const refId = row.getValue("refId") as string;
        return refId ? (
          <div className="font-mono text-xs text-muted-foreground">{refId}</div>
        ) : (
          <div className="text-muted-foreground text-xs">—</div>
        );
      },
    },
    {
      accessorKey: "type",
      header: "Type",
      cell: ({ row }) => {
        return <div>{row.getValue("type")}</div>;
      },
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => {
        const status = row.getValue("status") as string;
        let variant: "default" | "secondary" | "destructive" | "outline" =
          "default";

        if (status === "Live" || status === "Active") {
          variant = "default";
        } else if (status === "Pending" || status === "Draft") {
          variant = "secondary";
        } else if (status === "Paused" || status === "Redeeming") {
          variant = "outline";
        } else if (
          status === "Closed" ||
          status === "Suspended" ||
          status === "Inactive"
        ) {
          variant = "destructive";
        }

        return <Badge variant={variant}>{status}</Badge>;
      },
    },
    {
      accessorKey: "totalSupply",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Total Supply
            <ArrowUpDown />
          </Button>
        );
      },
      cell: ({ row }) => {
        const supply = parseFloat(row.getValue("totalSupply"));
        return <div>{supply.toLocaleString("en-US")}</div>;
      },
    },
    {
      accessorKey: "circulating",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Circulating
            <ArrowUpDown />
          </Button>
        );
      },
      cell: ({ row }) => {
        const circulating = parseFloat(row.getValue("circulating"));
        return <div>{circulating.toLocaleString("en-US")}</div>;
      },
    },
    {
      accessorKey: "approvedInvestors",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Approved Investors
            <ArrowUpDown />
          </Button>
        );
      },
      cell: ({ row }) => {
        const investors = parseFloat(row.getValue("approvedInvestors"));
        return <div>{investors.toLocaleString("en-US")}</div>;
      },
    },
    {
      accessorKey: "pendingActions",
      header: "Pending Actions",
      cell: ({ row }) => {
        const pending = row.getValue("pendingActions") as number;
        if (pending === 0) {
          return <div className="text-muted-foreground">No pending</div>;
        }
        return (
          <Badge variant="secondary" className="bg-orange-100 text-orange-800">
            {pending} require{pending === 1 ? "s" : ""} action
          </Badge>
        );
      },
    },
    {
      accessorKey: "lastActivity",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Last Activity
            <ArrowUpDown />
          </Button>
        );
      },
      cell: ({ row }) => {
        const date = row.getValue("lastActivity") as string;
        return <div>{new Date(date).toLocaleDateString("en-US")}</div>;
      },
    },
    {
      id: "actions",
      enableHiding: false,
      cell: ({ row }) => {
        const asset = row.original;

        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem onClick={() => handleViewAsset(asset)}>
                View asset
              </DropdownMenuItem>
              {/* <DropdownMenuItem onClick={() => handleUpdateAsset(asset)}>
                Update asset
              </DropdownMenuItem> */}
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];

  const table = useReactTable({
    data: assetItems,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
  });

  return (
    <div className="w-full">
      <div className="flex items-center py-4">
        <Input
          placeholder="Filter assets..."
          value={(table.getColumn("name")?.getFilterValue() as string) ?? ""}
          onChange={(event) =>
            table.getColumn("name")?.setFilterValue(event.target.value)
          }
          className="max-w-sm"
        />
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-end space-x-2 py-4">
        <div className="flex-1 text-sm text-muted-foreground">
          {table.getFilteredSelectedRowModel().rows.length} of{" "}
          {table.getFilteredRowModel().rows.length} row(s) selected.
        </div>
        <div className="space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            Next
          </Button>
        </div>
      </div>

      <ViewAssetModal
        asset={selectedAsset}
        open={viewModalOpen}
        onOpenChange={setViewModalOpen}
      />
      {/* <UpdateAssetModal
        asset={selectedAsset}
        open={updateModalOpen}
        onOpenChange={setUpdateModalOpen}
      /> */}
    </div>
  );
}
