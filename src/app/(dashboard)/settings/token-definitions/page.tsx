import TokensPeggedByAssetTable from "@/components/TokensPeggedByAssetTable";
import TokensPeggedByCurrencyTable from "@/components/TokensPeggedByCurrencyTable";

export default function TokenDefinitions() {
  return (
    <div className="w-full">
      <div>
        <h1 className="font-bold">Tokens Pegged By Currency</h1>
        <TokensPeggedByCurrencyTable />
      </div>
      <div>
        <h1 className="font-bold">Tokens Pegged By Asset</h1>
        <TokensPeggedByAssetTable />
      </div>
    </div>
  );
}
