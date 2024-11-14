import CustomersForReview from "@/components/CustomersForReview";
import DailySettlement from "@/components/DailySettlement";
import FeePayers from "@/components/FeePayers";
import TokenBalances from "@/components/TokenBalances";
import TopDailyVolume from "@/components/TopDailyVolume";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  return (
    <div className="flex flex-col">
      <h1 className="font-bold text-3xl">Dashboard</h1>
      <Separator className="my-2" />
      <div className="flex flex-col gap-4">
        <div className="w-full flex flex-col md:flex-row gap-4">
          <DailySettlement />
          <TopDailyVolume />
          <FeePayers />
        </div>
        <div className="w-full flex flex-col md:flex-row gap-4">
          <TokenBalances />
          <CustomersForReview />
        </div>
      </div>
    </div>
  );
}
