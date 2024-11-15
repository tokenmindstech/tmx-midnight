import CustomersTable from "@/components/CustomersTable";
import { Separator } from "@/components/ui/separator";

export default function Customers() {
  return (
    <div className="flex flex-col">
      <h1 className="font-bold text-3xl">Customers</h1>
      <Separator className="my-2" />
      <div className="flex flex-col gap-4">
        <CustomersTable />
      </div>
    </div>
  );
}
