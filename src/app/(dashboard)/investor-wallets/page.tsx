import { Separator } from "@/components/ui/separator";
import WalletsTable from "@/components/WalletsTable";

export default function InvestorWallets() {
  return (
    <div className="flex flex-col">
      <h1 className="font-bold text-3xl">Investor Wallets</h1>
      <Separator className="my-2" />
      <div className="flex flex-col gap-4">
        <WalletsTable />
      </div>
    </div>
  );
}
