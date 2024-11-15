import { DatePickerWithRange } from "@/components/DatePickerWithRange";
import ReportsTable from "@/components/ReportsTable";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";

export default function Reports() {
  return (
    <div className="flex flex-col">
      <h1 className="font-bold text-3xl">Reports</h1>
      <Separator className="my-2" />
      <div className="flex flex-col gap-4">
        <div className="w-full flex items-end gap-1">
          <div className="">
            <Label className="text-xs" htmlFor="date">
              Date Range
            </Label>
            <DatePickerWithRange />
          </div>
          <div>
            <Label className="text-xs" htmlFor="operation">
              Operations
            </Label>
            <Select defaultValue="tokens">
              <SelectTrigger className="w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="tokens">Tokens</SelectItem>
                <SelectItem value="transactions">Transactions</SelectItem>
                <SelectItem value="compliance">Compliance Reports</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button variant={"outline"}>Generate</Button>
        </div>
        <ReportsTable />
      </div>
    </div>
  );
}
