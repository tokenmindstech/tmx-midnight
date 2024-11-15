import OrdersTable from "@/components/OrdersTable";
import { Separator } from "@/components/ui/separator";

export default function Orders() {
  return (
    <div className="flex flex-col">
      <h1 className="font-bold text-3xl">Orders</h1>
      <Separator className="my-2" />
      <div className="flex flex-col gap-4">
        <OrdersTable />
      </div>
    </div>
  );
}
