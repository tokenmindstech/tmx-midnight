import { Separator } from "@/components/ui/separator";
import UsersTable from "@/components/UsersTable";

export default function Users() {
  return (
    <div className="flex flex-col">
      <h1 className="font-bold text-3xl">Users</h1>
      <Separator className="my-2" />
      <div className="flex flex-col gap-4">
        <UsersTable />
      </div>
    </div>
  );
}
