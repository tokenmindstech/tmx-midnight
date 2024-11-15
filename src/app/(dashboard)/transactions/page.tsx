import { Separator } from "@/components/ui/separator";
import TransactionsTable from "@/components/TransactionsTable";

export default function Transactions() {
  return (
    <div className="flex flex-col">
      <h1 className="font-bold text-3xl">Transactions</h1>
      <Separator className="my-2" />
      <div className="flex flex-col gap-4">
        <TransactionsTable />
      </div>
    </div>
  );
}
