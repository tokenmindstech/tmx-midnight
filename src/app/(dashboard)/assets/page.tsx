import AssetsTable from "@/components/AssetsTable";
import { Separator } from "@/components/ui/separator";

export default function Assets() {
  return (
    <div className="flex flex-col">
      <h1 className="font-bold text-3xl">Assets</h1>
      <Separator className="my-2" />
      <div className="flex flex-col gap-4">
        <AssetsTable />
      </div>
    </div>
  );
}
