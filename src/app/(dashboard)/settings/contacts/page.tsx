import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";

export default function Contacts() {
  return (
    <div className="w-full flex flex-wrap gap-4">
      <Card className="max-w-96 min-w-80 w-full">
        <CardHeader>
          <CardTitle>Contacts</CardTitle>
          <Separator />
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <p className="text-sm font-bold">
            Contact Name:{" "}
            <span className="text-sm font-normal">Johny Walker</span>
          </p>
          <p className="text-sm font-bold">
            Email:{" "}
            <span className="text-sm font-normal">johny@rexus.world</span>
          </p>
          <p className="text-sm font-bold">
            Phone: <span className="text-sm font-normal">N/A</span>
          </p>
          <p className="text-sm font-bold">
            Address: <span className="text-sm font-normal">N/A</span>
          </p>
          <p className="text-sm font-bold">
            IBAN: <span className="text-sm font-normal">N/A</span>
          </p>
          <p className="text-sm font-bold">
            Website:{" "}
            <span className="text-sm font-normal hover:underline">
              <Link href="https://rexus.world" target="_blank">
                https://rexus.world
              </Link>
            </span>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
