"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  CheckCircle2,
  ChevronRight,
  Copy,
  ExternalLink,
  Loader2,
  LogOut,
  PlugZap,
  ShieldCheck,
  Wallet,
  XCircle,
} from "lucide-react";
import { useCantonWallet, WalletType } from "@/providers/canton-wallet-provider";
import { toast } from "sonner";

// ── Wallet option definitions ─────────────────────────────────────────────────

interface WalletOption {
  id: WalletType;
  name: string;
  description: string;
  tag: string;
  tagColor: string;
  logo: React.ReactNode;
  requiresForm?: boolean;
}

const WALLET_OPTIONS: WalletOption[] = [
  {
    id: "splice",
    name: "Splice Wallet",
    description:
      "Official Canton Network Global Synchronizer wallet. Connect with your Splice party credentials.",
    tag: "Recommended",
    tagColor: "bg-green-100 text-green-700",
    logo: (
      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-sm">
        <span className="text-white font-bold text-sm">CN</span>
      </div>
    ),
  },
  {
    id: "da-ledger",
    name: "DA Ledger API",
    description:
      "Connect directly to a Digital Asset participant node via the HTTP Ledger API.",
    tag: "Enterprise",
    tagColor: "bg-blue-100 text-blue-700",
    requiresForm: true,
    logo: (
      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-blue-700 flex items-center justify-center shadow-sm">
        <span className="text-white font-bold text-sm">DA</span>
      </div>
    ),
  },
];

// ── Helper: truncate party ID ─────────────────────────────────────────────────

function truncatePartyId(id: string, chars = 20) {
  if (id.length <= chars + 8) return id;
  return `${id.slice(0, chars)}…${id.slice(-6)}`;
}

// ── SubView: wallet picker ────────────────────────────────────────────────────

function WalletPicker({
  onSelect,
}: {
  onSelect: (w: WalletOption) => void;
}) {
  return (
    <div className="flex flex-col gap-3 pt-2">
      <p className="text-sm text-gray-500">
        Select a Canton Network-compatible wallet to connect to the TMX platform.
      </p>

      <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 flex items-start gap-3">
        <ShieldCheck className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
        <p className="text-xs text-amber-700 leading-relaxed">
          This platform runs on the <strong>Canton Network</strong>. Only Canton-native wallets 
          are supported. MetaMask and EVM wallets are not compatible.
        </p>
      </div>

      <div className="flex flex-col gap-2 mt-1">
        {WALLET_OPTIONS.map((w) => (
          <button
            key={w.id}
            onClick={() => onSelect(w)}
            className="flex items-center gap-4 p-4 rounded-xl border border-gray-200 hover:border-violet-400 hover:bg-violet-50/40 transition-all group text-left"
          >
            {w.logo}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-sm text-gray-800">{w.name}</span>
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${w.tagColor}`}>
                  {w.tag}
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{w.description}</p>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-violet-500 shrink-0 transition-colors" />
          </button>
        ))}
      </div>
    </div>
  );
}

// ── SubView: DA Ledger API form ───────────────────────────────────────────────

function LedgerApiForm({
  onConnect,
  onBack,
  loading,
}: {
  onConnect: (url: string, token: string) => void;
  onBack: () => void;
  loading: boolean;
}) {
  const [url, setUrl] = useState("");
  const [token, setToken] = useState("");

  return (
    <div className="flex flex-col gap-4 pt-2">
      <p className="text-sm text-gray-500">
        Enter your Digital Asset participant node details to connect via the HTTP Ledger API.
      </p>

      <div className="flex flex-col gap-1.5">
        <Label className="text-sm font-medium">Ledger URL <span className="text-red-500">*</span></Label>
        <Input
          placeholder="https://your-node.canton.example.com"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="bg-white font-mono text-sm"
          disabled={loading}
        />
        <p className="text-xs text-gray-400">The base URL of your Canton participant node Ledger API.</p>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label className="text-sm font-medium">API Token (optional)</Label>
        <Input
          placeholder="Bearer token or leave blank for unauthenticated"
          value={token}
          onChange={(e) => setToken(e.target.value)}
          type="password"
          className="bg-white font-mono text-sm"
          disabled={loading}
        />
      </div>

      <div className="flex justify-between gap-3 pt-1">
        <Button variant="outline" onClick={onBack} disabled={loading}>
          Back
        </Button>
        <Button
          disabled={!url || loading}
          onClick={() => onConnect(url, token)}
          className="bg-violet-600 hover:bg-violet-700 text-white flex-1"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin mr-2" />
              Connecting…
            </>
          ) : (
            "Connect to Node"
          )}
        </Button>
      </div>
    </div>
  );
}

// ── SubView: connecting spinner ───────────────────────────────────────────────

function ConnectingView({ walletName }: { walletName: string }) {
  return (
    <div className="flex flex-col items-center gap-4 py-8">
      <div className="w-16 h-16 rounded-full bg-violet-100 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-violet-600 animate-spin" />
      </div>
      <div className="text-center">
        <p className="font-semibold text-gray-800">Connecting to {walletName}</p>
        <p className="text-sm text-gray-500 mt-1">
          Authenticating with the Canton Network…
        </p>
      </div>
      <div className="flex flex-col gap-1.5 w-full max-w-xs">
        {["Initialising secure channel", "Verifying party credentials", "Loading Canton ledger state"].map(
          (step, i) => (
            <div key={step} className="flex items-center gap-2 text-xs text-gray-500">
              <Loader2 className="w-3 h-3 animate-spin text-violet-400" style={{ animationDelay: `${i * 0.3}s` }} />
              {step}
            </div>
          )
        )}
      </div>
    </div>
  );
}

// ── SubView: error ────────────────────────────────────────────────────────────

function ErrorView({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="flex flex-col items-center gap-4 py-8">
      <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center">
        <XCircle className="w-8 h-8 text-red-500" />
      </div>
      <div className="text-center">
        <p className="font-semibold text-gray-800">Connection Failed</p>
        <p className="text-sm text-gray-500 mt-1">{message}</p>
      </div>
      <Button variant="outline" onClick={onRetry}>
        Try Again
      </Button>
    </div>
  );
}

// ── SubView: connected ────────────────────────────────────────────────────────

function ConnectedView({
  onDisconnect,
  onClose,
}: {
  onDisconnect: () => void;
  onClose: () => void;
}) {
  const { partyId, displayName, nodeUrl, walletType } = useCantonWallet();
  const [copied, setCopied] = useState(false);

  const walletLabel = walletType === "splice" ? "Splice Wallet" : "DA Ledger API";

  const copyPartyId = () => {
    if (partyId) {
      navigator.clipboard.writeText(partyId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast.success("Party ID copied!");
    }
  };

  return (
    <div className="flex flex-col gap-4 pt-1">
      {/* Status banner */}
      <div className="flex items-center gap-3 p-4 rounded-xl bg-green-50 border border-green-200">
        <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-sm text-green-800">
            Connected via {walletLabel}
          </p>
          <p className="text-xs text-green-700 mt-0.5 truncate">{nodeUrl}</p>
        </div>
        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shrink-0" />
      </div>

      <Separator />

      {/* Party details */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">Display Name</p>
          <p className="text-sm font-semibold text-gray-800">{displayName}</p>
        </div>

        <div className="flex flex-col gap-1">
          <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">Canton Party ID</p>
          <div className="flex items-center gap-2 bg-gray-50 rounded-lg border p-2.5">
            <code className="text-xs text-gray-700 flex-1 break-all leading-relaxed">
              {truncatePartyId(partyId ?? "", 30)}
            </code>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={copyPartyId}
                    className="text-gray-400 hover:text-violet-600 transition-colors shrink-0"
                  >
                    {copied ? (
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </TooltipTrigger>
                <TooltipContent>Copy full Party ID</TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">Network</p>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="text-xs gap-1.5">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
              Canton Network · Global Synchronizer
            </Badge>
          </div>
        </div>
      </div>

      <Separator />

      <div className="flex justify-between gap-3">
        <Button
          variant="outline"
          className="gap-2 text-red-600 border-red-200 hover:bg-red-50"
          onClick={() => {
            onDisconnect();
            onClose();
            toast.info("Wallet disconnected.");
          }}
        >
          <LogOut className="w-4 h-4" />
          Disconnect
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="gap-1.5 text-gray-500"
          onClick={() =>
            window.open("https://wallet.canton.global", "_blank")
          }
        >
          <ExternalLink className="w-3.5 h-3.5" />
          Open Splice Wallet
        </Button>
      </div>
    </div>
  );
}

// ── Main modal ────────────────────────────────────────────────────────────────

export default function WalletConnectModal() {
  const { status, walletType, connect, disconnect, error } = useCantonWallet();
  const [open, setOpen] = useState(false);
  const [selectedWallet, setSelectedWallet] = useState<WalletOption | null>(null);

  const isConnected = status === "connected";
  const isConnecting = status === "connecting";

  const handleSelect = async (wallet: WalletOption) => {
    setSelectedWallet(wallet);
    if (!wallet.requiresForm) {
      await connect(wallet.id);
    }
  };

  const handleLedgerConnect = async (url: string, token: string) => {
    await connect("da-ledger", { ledgerUrl: url, apiToken: token });
  };

  const handleReset = () => {
    setSelectedWallet(null);
  };

  const getTitle = () => {
    if (isConnected) return "Wallet Connected";
    if (isConnecting) return "Connecting…";
    if (selectedWallet?.requiresForm) return selectedWallet.name;
    return "Connect Canton Wallet";
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {isConnected ? (
          <Button
            variant="outline"
            size="sm"
            className="gap-2 border-green-300 text-green-700 hover:bg-green-50 h-9 px-3"
          >
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="hidden sm:inline font-mono text-xs">
              {walletType === "splice" ? "Splice" : "DA Node"}
            </span>
            <Wallet className="w-3.5 h-3.5" />
          </Button>
        ) : (
          <Button
            variant="outline"
            size="sm"
            className="gap-2 h-9 px-3 border-violet-300 text-violet-700 hover:bg-violet-50"
          >
            <PlugZap className="w-3.5 h-3.5" />
            <span className="hidden sm:inline text-xs font-medium">Connect Wallet</span>
          </Button>
        )}
      </DialogTrigger>

      <DialogContent className="sm:max-w-md bg-white">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Wallet className="w-5 h-5 text-violet-600" />
            {getTitle()}
          </DialogTitle>
        </DialogHeader>

        {/* Content router */}
        {isConnected && (
          <ConnectedView onDisconnect={disconnect} onClose={() => setOpen(false)} />
        )}

        {!isConnected && isConnecting && (
          <ConnectingView walletName={selectedWallet?.name ?? "wallet"} />
        )}

        {!isConnected && !isConnecting && status === "error" && (
          <ErrorView message={error ?? "Unknown error"} onRetry={handleReset} />
        )}

        {!isConnected && !isConnecting && status !== "error" && !selectedWallet && (
          <WalletPicker onSelect={handleSelect} />
        )}

        {!isConnected && !isConnecting && status !== "error" && selectedWallet?.requiresForm && (
          <LedgerApiForm
            onConnect={handleLedgerConnect}
            onBack={handleReset}
            loading={isConnecting}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
