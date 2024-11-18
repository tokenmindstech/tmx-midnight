const feePayersETH: FeePayer[] = [
  {
    id: "FP-001-2024",
    publicKey: "0x7829B2b4F4A86561f9162851BC40FE1563A37835",
    status: "Available",
    type: "Fee",
    statusChange: "2024-01-15T08:30:00Z",
    balance: 5000.75,
  },
  {
    id: "FP-002-2024",
    publicKey: "0x9A45D7c8E4B89123a4F5e6B7c8D9E0F1A2B3C4D5",
    status: "Available",
    type: "Fee",
    statusChange: "2024-01-10T14:20:00Z",
    balance: 3250.5,
  },
];

const feePayersBSC: FeePayer[] = [
  {
    id: "FP-003-2024",
    publicKey: "0xB1C2D3E4F5A6B7C8D9E0F1A2B3C4D5E6F7A8B9C0",
    status: "Inactive",
    type: "Fee",
    statusChange: "2024-01-05T11:45:00Z",
    balance: 0.0,
  },
  {
    id: "FP-004-2024",
    publicKey: "0xE5F6A7B8C9D0E1F2A3B4C5D6E7F8A9B0C1D2E3F4",
    status: "Available",
    type: "Fee",
    statusChange: "2024-01-18T16:15:00Z",
    balance: 7800.25,
  },
];

const feePayersBASE: FeePayer[] = [
  {
    id: "FP-005-2024",
    publicKey: "0xD4E5F6A7B8C9D0E1F2A3B4C5D6E7F8A9B0C1D2E3",
    status: "Inactive",
    type: "Fee",
    statusChange: "2024-01-08T09:50:00Z",
    balance: 125.0,
  },
  {
    id: "FP-006-2024",
    publicKey: "0xA1B2C3D4E5F6A7B8C9D0E1F2A3B4C5D6E7F8A9B0",
    status: "Available",
    type: "Fee",
    statusChange: "2024-01-20T13:40:00Z",
    balance: 4500.8,
  },
];

export { feePayersBASE, feePayersBSC, feePayersETH };
