import SanctionListTable from "@/components/SanctionListTable";
import { Separator } from "@/components/ui/separator";

export default function Blocklists() {
  return (
    <div className="flex flex-col">
      <h1 className="font-bold text-3xl">Blocklists</h1>
      <Separator className="my-2" />
      <div className="flex flex-col gap-4">
        <SanctionListTable />
      </div>
    </div>
  );
}
