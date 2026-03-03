"use client";
import {
  ColumnDef,
  ColumnFiltersState,
  SortingState,
  VisibilityState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { ArrowUpDown, Copy, MoreHorizontal } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useState } from "react";
import transactionItems from "@/lib/constants/transactionsItems";
import { toast } from "sonner";

// Direction badge styling
const DIRECTION_STYLES: Record<TransactionItem["direction"], string> = {
  Transfer: "bg-blue-100 text-blue-700 border-blue-200",
  Issue:    "bg-green-100 text-green-700 border-green-200",
  Redeem:   "bg-orange-100 text-orange-700 border-orange-200",
  Return:   "bg-gray-100 text-gray-600 border-gray-200",
};

// Shorten a Canton party ID for display: "john.doe::1220…abcd"
function shortPartyId(id: string) {
  const [hint, hash] = id.split("::");
  if (!hash) return id;
  return `${hint}::…${hash.slice(-8)}`;
}

// Table Columns
const columns: ColumnDef<TransactionItem>[] = [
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
    accessorKey: "date",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Date
        <ArrowUpDown />
      </Button>
    ),
    cell: ({ row }) => (
      <div className="whitespace-nowrap text-xs">{row.getValue("date")}</div>
    ),
  },
  {
    accessorKey: "txCode",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Ledger Offset
        <ArrowUpDown />
      </Button>
    ),
    cell: ({ row }) => {
      const offset: string = row.getValue("txCode");
      return (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <div
                className="font-mono text-xs bg-slate-50 border border-slate-200 rounded px-2 py-1 inline-block cursor-default"
              >
                {offset}
              </div>
            </TooltipTrigger>
            <TooltipContent>Canton ledger absolute offset</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      );
    },
  },
  {
    accessorKey: "direction",
    header: "Direction",
    cell: ({ row }) => {
      const dir: TransactionItem["direction"] = row.getValue("direction");
      return (
        <Badge
          variant="outline"
          className={`text-xs font-medium ${DIRECTION_STYLES[dir]}`}
        >
          {dir}
        </Badge>
      );
    },
  },
  {
    accessorKey: "partyId",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Party ID
        <ArrowUpDown />
      </Button>
    ),
    cell: ({ row }) => {
      const partyId: string = row.getValue("partyId");
      return (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                className="font-mono text-xs text-left hover:text-violet-700 transition-colors flex items-center gap-1.5 group"
                onClick={() => {
                  navigator.clipboard.writeText(partyId);
                  toast.success("Party ID copied!");
                }}
              >
                <span className="max-w-[180px] truncate">
                  {shortPartyId(partyId)}
                </span>
                <Copy className="w-3 h-3 opacity-0 group-hover:opacity-100 shrink-0" />
              </button>
            </TooltipTrigger>
            <TooltipContent className="font-mono text-xs max-w-sm break-all">
              {partyId}
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      );
    },
  },
  {
    accessorKey: "tokenSymbol",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Token
        <ArrowUpDown />
      </Button>
    ),
    cell: ({ row }) => (
      <Badge variant="secondary" className="font-mono text-xs font-semibold">
        {row.getValue("tokenSymbol")}
      </Badge>
    ),
  },
  {
    accessorKey: "tokenAmount",
    header: () => <div className="text-right">Amount</div>,
    cell: ({ row }) => {
      const raw: string = row.getValue("tokenAmount");
      // Display full 18-decimal number trimmed
      const display = parseFloat(raw).toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 6,
      });
      return <div className="text-right font-mono text-xs tabular-nums">{display}</div>;
    },
  },
  {
    accessorKey: "synchronizerId",
    header: "Synchronizer",
    cell: ({ row }) => {
      const sync: string = row.getValue("synchronizerId");
      return (
        <div className="flex items-center gap-1.5 text-xs text-gray-500">
          <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
          {sync}
        </div>
      );
    },
  },
  {
    id: "actions",
    enableHiding: false,
    cell: ({ row }) => {
      const tx = row.original;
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
            <DropdownMenuItem
              onClick={() => {
                navigator.clipboard.writeText(tx.txCode);
                toast.success("Ledger offset copied!");
              }}
            >
              Copy ledger offset
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => {
                navigator.clipboard.writeText(tx.partyId);
                toast.success("Party ID copied!");
              }}
            >
              Copy party ID
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>View investor</DropdownMenuItem>
            <DropdownMenuItem>View transaction details</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];

export default function TransactionsTable() {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = useState({});
  const [data] = useState<TransactionItem[]>(transactionItems);

  const table = useReactTable({
    data,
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
      <div className="flex items-center py-4 gap-3">
        <Input
          placeholder="Filter by party ID..."
          value={(table.getColumn("partyId")?.getFilterValue() as string) ?? ""}
          onChange={(event) =>
            table.getColumn("partyId")?.setFilterValue(event.target.value)
          }
          className="max-w-sm"
        />
        <Input
          placeholder="Filter by token..."
          value={(table.getColumn("tokenSymbol")?.getFilterValue() as string) ?? ""}
          onChange={(event) =>
            table.getColumn("tokenSymbol")?.setFilterValue(event.target.value)
          }
          className="max-w-[160px]"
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
                            header.getContext(),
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
                        cell.getContext(),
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
    </div>
  );
}
