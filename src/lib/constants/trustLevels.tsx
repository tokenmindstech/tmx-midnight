const trustLevels: TrustLevel[] = [
  {
    id: "1",
    name: "NEW",
    type: "ALL",
    buyLimitDay: 100,
    buyLimitMonth: 1000,
    sellLimitDay: 100,
    sellLimitMonth: 1000,
    tokenBalanceLimit: 10000,
  },
  {
    id: "2",
    name: "TRUSTED",
    type: "ALL",
    buyLimitDay: 1000,
    buyLimitMonth: 10000,
    sellLimitDay: 1000,
    sellLimitMonth: 10000,
    tokenBalanceLimit: 0,
  },
  {
    id: "3",
    name: "MERCHANT",
    type: "ALL",
    buyLimitDay: 10000,
    buyLimitMonth: 100000,
    sellLimitDay: 10000,
    sellLimitMonth: 100000,
    tokenBalanceLimit: 0,
  },
];

export default trustLevels;
