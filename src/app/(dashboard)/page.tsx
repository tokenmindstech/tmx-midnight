import DailySettlement from "@/components/DailySettlement";
import TopDailyVolume from "@/components/TopDailyVolume";

import { Separator } from "@/components/ui/separator";

export default function Home() {
  return (
    <div className="flex flex-col">
      <h1 className="font-bold text-3xl">Dashboard</h1>
      <Separator className="my-2" />
      <div className="w-full h-full flex flex-wrap gap-5">
        <DailySettlement />
        <TopDailyVolume />
      </div>
    </div>
  );
}
