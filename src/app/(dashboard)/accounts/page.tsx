import AccountsTable from "@/components/AccountsTable";
import { Separator } from "@/components/ui/separator";

export default function Accounts() {
  return (
    <div className="flex flex-col">
      <h1 className="font-bold text-3xl">Accounts</h1>
      <Separator className="my-2" />
      <div className="flex flex-col gap-4">
        <AccountsTable />
      </div>
    </div>
  );
}
