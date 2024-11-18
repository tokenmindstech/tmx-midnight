import PaymentMethodsTable from "@/components/PaymentMethodsTable";
import {
  BASEPaymentMethod,
  BSCPaymentMethod,
  ETHPaymentMethod,
} from "@/lib/constants/paymentMethodItems";

export default function PaymentMethods() {
  return (
    <div className="w-full">
      <div>
        <h1 className="font-bold">ETHEREUM</h1>
        <PaymentMethodsTable items={ETHPaymentMethod} />
      </div>
      <div>
        <h1 className="font-bold">BINANCE SMART CHAIN</h1>
        <PaymentMethodsTable items={BSCPaymentMethod} />
      </div>
      <div>
        <h1 className="font-bold">BASE</h1>
        <PaymentMethodsTable items={BASEPaymentMethod} />
      </div>
    </div>
  );
}
