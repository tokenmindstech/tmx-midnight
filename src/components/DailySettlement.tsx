import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { Separator } from "./ui/separator";

export default function DailySettlement() {
  return (
    <Card className="md:max-w-xs w-full">
      <CardHeader>
        <CardTitle>Issuer Settlements (Daily)</CardTitle>
      </CardHeader>
      <CardContent className="relative">
        <div className="flex flex-col items-center h-full justify-between">
          <div className="flex flex-row items-end justify-between w-full">
            <p>Funding</p>
            <p className="text-2xl font-bold">$ 300.00</p>
          </div>
          <Separator className="my-4" />
          <div className="flex flex-row items-end justify-between w-full">
            <p>Payout</p>
            <p className="text-2xl font-bold">$ 300.00</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
