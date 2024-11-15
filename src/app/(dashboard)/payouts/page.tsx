import PayoutsTable from "@/components/PayoutsTable";
import { Separator } from "@/components/ui/separator";

export default function Payouts() {
  return (
    <div className="flex flex-col">
      <h1 className="font-bold text-3xl">Payouts</h1>
      <Separator className="my-2" />
      <div className="flex flex-col gap-4">
        <PayoutsTable />
      </div>
    </div>
  );
}
