import AssetsTable from "@/components/AssetsTable";
import AddAssetModal from "@/components/AddAssetModal";
import { Separator } from "@/components/ui/separator";

export default function Assets() {
  return (
    <div className="flex flex-col">
      <div className="flex justify-between items-center">
        <h1 className="font-bold text-3xl">Assets</h1>
        <AddAssetModal />
      </div>
      <Separator className="my-2" />
      <div className="flex flex-col gap-4">
        <AssetsTable />
      </div>
    </div>
  );
}
