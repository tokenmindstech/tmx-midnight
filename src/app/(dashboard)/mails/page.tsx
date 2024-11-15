import MailsTable from "@/components/MailsTable";
import { Separator } from "@/components/ui/separator";

export default function Mails() {
  return (
    <div className="flex flex-col">
      <h1 className="font-bold text-3xl">Mails</h1>
      <Separator className="my-2" />
      <div className="flex flex-col gap-4">
        <MailsTable />
      </div>
    </div>
  );
}
