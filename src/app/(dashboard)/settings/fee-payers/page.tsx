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
        <h1 className="font-bold">Fee Payers - ETHEREUM</h1>
        <FeePayersTable items={feePayersETH} />
      </div>
      <div>
        <h1 className="font-bold">Fee Payers - BINANCE SMART CHAIN</h1>
        <FeePayersTable items={feePayersBSC} />
      </div>
      <div>
        <h1 className="font-bold">Fee Payers - BASE</h1>
        <FeePayersTable items={feePayersBASE} />
      </div>
    </div>
  );
}
