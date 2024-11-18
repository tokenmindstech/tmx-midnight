const ETHPaymentMethod: PaymentMethod[] = [
  {
    id: "1",
    code: "BUY_ETH",
    name: "BUY ETH",
    method: "Generic Payment",
    type: "BUY",
    currency: "USD",
    serviceFee: 25.0,
    bankFixed: 15.0,
    bankPercentage: 0.5,
  },
  {
    id: "2",
    code: "SELL_ETH",
    name: "SELL ETH",
    method: "Generic Payment",
    type: "SELL",
    currency: "USD",
    serviceFee: 10.0,
    bankFixed: 5.0,
    bankPercentage: 0.3,
  },
];

const BSCPaymentMethod: PaymentMethod[] = [
  {
    id: "1",
    code: "SELL_BSC",
    name: "SELL BSC",
    method: "Generic Payment",
    type: "SELL",
    currency: "USD",
    serviceFee: 20.0,
    bankFixed: 12.0,
    bankPercentage: 0.4,
  },
  {
    id: "2",
    code: "BUY_BSC",
    name: "BUY BSC",
    method: "Generic Payment",
    type: "BUY",
    currency: "USD",
    serviceFee: 5.0,
    bankFixed: 2.5,
    bankPercentage: 0.2,
  },
];

const BASEPaymentMethod: PaymentMethod[] = [
  {
    id: "1",
    code: "SELL_BASE",
    name: "SELL BASE",
    method: "Generic Payment",
    type: "SELL",
    currency: "USD",
    serviceFee: 15.0,
    bankFixed: 8.0,
    bankPercentage: 0.35,
  },
  {
    id: "2",
    code: "BUY_BASE",
    name: "BUY BASE",
    method: "Generic Payment",
    type: "BUY",
    currency: "USD",
    serviceFee: 12.0,
    bankFixed: 6.0,
    bankPercentage: 0.45,
  },
];

export { ETHPaymentMethod, BSCPaymentMethod, BASEPaymentMethod };
