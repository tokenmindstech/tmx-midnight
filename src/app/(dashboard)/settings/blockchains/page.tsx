import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function Blockchains() {
  return (
    <div className="w-full flex flex-wrap gap-4">
      <Card className="max-w-96 min-w-80 w-full">
        <CardHeader>
          <CardTitle>Ethereum</CardTitle>
          <Separator />
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <p className="text-sm font-bold">
            Code: <span className="text-sm font-normal">ETH</span>
          </p>
          <p className="text-sm font-bold">
            Status <Badge variant="default">Active</Badge>
          </p>
        </CardContent>
      </Card>
      <Card className="max-w-96 min-w-80 w-full">
        <CardHeader>
          <CardTitle>Binance Smart Chain</CardTitle>
          <Separator />
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <p className="text-sm font-bold">
            Code: <span className="text-sm font-normal">BSC</span>
          </p>
          <p className="text-sm font-bold">
            Status <Badge variant="default">Active</Badge>
          </p>
        </CardContent>
      </Card>
      <Card className="max-w-96 min-w-80 w-full">
        <CardHeader>
          <CardTitle>Base</CardTitle>
          <Separator />
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <p className="text-sm font-bold">
            Code: <span className="text-sm font-normal">BASE</span>
          </p>
          <p className="text-sm font-bold">
            Status <Badge variant="destructive">Inactive</Badge>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
