import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function Settings() {
  return (
    <div className="w-full flex flex-wrap gap-4">
      <Card className="max-w-96 min-w-80 w-full">
        <CardHeader>
          <CardTitle>Configurations</CardTitle>
          <Separator />
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <p className="text-sm font-bold">
            Partner Name: <span className="text-sm font-normal">Demo App</span>
          </p>
          <p className="text-sm font-bold">
            Partner Code: <span className="text-sm font-normal">DEMO</span>
          </p>
          <p className="text-sm font-bold">
            Base Currency: <span className="text-sm font-normal">USD</span>
          </p>
          <Separator />
          <p className="text-sm font-bold">
            Account creation:{" "}
            <span className="text-sm font-normal">Enabled</span>
          </p>
          <p className="text-sm font-bold">
            Customer transaction:{" "}
            <span className="text-sm font-normal">Enabled</span>
          </p>
        </CardContent>
      </Card>
      <Card className="max-w-96 min-w-80 w-full">
        <CardHeader>
          <CardTitle>Financial Limits</CardTitle>
          <Separator />
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <p className="text-sm font-bold">
            Max daily buy value:{" "}
            <span className="text-sm font-normal">0.00 USD</span>
          </p>
          <p className="text-sm font-bold">
            Max daily sell value:{" "}
            <span className="text-sm font-normal">0.00 USD</span>
          </p>
        </CardContent>
      </Card>
      <Card className="max-w-96 min-w-80 w-full">
        <CardHeader>
          <CardTitle>Compliance and Customer Process</CardTitle>
          <Separator />
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <p className="text-sm font-bold">
            Ignore Customer Currency for Buy Transactions:{" "}
            <span className="text-sm font-normal">No</span>
          </p>
          <p className="text-sm font-bold">
            Instant Account Activation:{" "}
            <span className="text-sm font-normal">No</span>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
