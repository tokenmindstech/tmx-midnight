"use client";

import React, { createContext, useContext, useState, useCallback } from "react";

export type WalletType = "splice" | "da-ledger" | null;
export type WalletStatus = "disconnected" | "connecting" | "connected" | "error";

export interface CantonWalletState {
  status: WalletStatus;
  walletType: WalletType;
  partyId: string | null;
  displayName: string | null;
  nodeUrl: string | null;
  error: string | null;
}

interface CantonWalletContextValue extends CantonWalletState {
  connect: (type: WalletType, opts?: { ledgerUrl?: string; apiToken?: string }) => Promise<void>;
  disconnect: () => void;
}

const defaultState: CantonWalletState = {
  status: "disconnected",
  walletType: null,
  partyId: null,
  displayName: null,
  nodeUrl: null,
  error: null,
};

const CantonWalletContext = createContext<CantonWalletContextValue>({
  ...defaultState,
  connect: async () => {},
  disconnect: () => {},
});

// Generates a deterministic-looking Canton party ID
function mockPartyId(seed: string) {
  const hex = Array.from(seed)
    .map((c) => c.charCodeAt(0).toString(16).padStart(2, "0"))
    .join("")
    .substring(0, 56);
  return `tmx_demo::1220${hex}`;
}

export function CantonWalletProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<CantonWalletState>(defaultState);

  const connect = useCallback(
    async (type: WalletType, opts?: { ledgerUrl?: string; apiToken?: string }) => {
      setState((s) => ({ ...s, status: "connecting", walletType: type, error: null }));

      // Simulate async connection handshake
      await new Promise((r) => setTimeout(r, 1800));

      if (type === "splice") {
        setState({
          status: "connected",
          walletType: "splice",
          partyId: mockPartyId("tokenminds-splice-demo"),
          displayName: "TMX Demo Org",
          nodeUrl: "https://wallet.canton.global",
          error: null,
        });
      } else if (type === "da-ledger") {
        if (!opts?.ledgerUrl) {
          setState((s) => ({
            ...s,
            status: "error",
            error: "Ledger URL is required.",
          }));
          return;
        }
        setState({
          status: "connected",
          walletType: "da-ledger",
          partyId: mockPartyId(opts.ledgerUrl),
          displayName: "DA Participant Node",
          nodeUrl: opts.ledgerUrl,
          error: null,
        });
      }
    },
    []
  );

  const disconnect = useCallback(() => {
    setState(defaultState);
  }, []);

  return (
    <CantonWalletContext.Provider value={{ ...state, connect, disconnect }}>
      {children}
    </CantonWalletContext.Provider>
  );
}

export function useCantonWallet() {
  return useContext(CantonWalletContext);
}
