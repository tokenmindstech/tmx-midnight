import FeePayersTable from "@/components/FeePayersTable";
import {
  feePayersBASE,
  feePayersBSC,
  feePayersETH,
} from "@/lib/constants/feePayers";

export default function FeePayers() {
  return (
    <div className="w-full">
      <div>
        <h1 className="font-bold">Network Fee Accounts - ETHEREUM</h1>
        <FeePayersTable items={feePayersETH} />
      </div>
      <div>
        <h1 className="font-bold">
          Network Fee Accounts - BINANCE SMART CHAIN
        </h1>
        <FeePayersTable items={feePayersBSC} />
      </div>
      <div>
        <h1 className="font-bold">Network Fee Accounts - BASE</h1>
        <FeePayersTable items={feePayersBASE} />
      </div>
    </div>
  );
}
