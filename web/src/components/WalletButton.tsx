import React, { useState } from "react";
import type { WalletState, WalletId } from "../hooks/useWalletConnection.js";

interface Props {
  wallet: WalletState;
}

function shortAddress(addr: string): string {
  return `${addr.slice(0, 4)}…${addr.slice(-4)}`;
}

const WALLETS: { id: WalletId; name: string; desc: string; icon: string }[] = [
  { id: "freighter", name: "Freighter", desc: "Browser extension", icon: "🪐" },
  { id: "lobstr",    name: "Lobstr",    desc: "Mobile & desktop",  icon: "🦞" },
];

export function WalletButton({ wallet }: Props) {
  const { status, address, walletId, error, connect, disconnect } = wallet;
  const [showPicker, setShowPicker] = useState(false);

  if (status === "restoring") {
    return <div className="h-9 w-32 animate-pulse rounded-xl bg-white/10" />;
  }

  if (status === "connected" && address) {
    const active = WALLETS.find((w) => w.id === walletId);
    return (
      <div className="flex items-center gap-2">
        <span
          title={address}
          className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-sm font-semibold text-emerald-400"
        >
          <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          {active?.icon} {shortAddress(address)}
        </span>
        <button
          onClick={disconnect}
          className="rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 px-3 py-1.5 text-sm font-medium text-gray-400 hover:text-white transition-all"
        >
          Disconnect
        </button>
      </div>
    );
  }

  return (
    <div className="relative flex flex-col items-end gap-1">
      <button
        onClick={() => setShowPicker((v) => !v)}
        className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 px-4 py-2 text-sm font-semibold text-white transition-all shadow-lg shadow-violet-500/20"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 9V7a5 5 0 00-10 0v2M5 9h14l1 12H4L5 9z" />
        </svg>
        Connect Wallet
        <svg xmlns="http://www.w3.org/2000/svg" className={`h-3 w-3 transition-transform ${showPicker ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {showPicker && (
        <div className="absolute top-12 right-0 z-50 w-60 rounded-2xl border border-white/10 bg-[#0f0f1a] shadow-2xl shadow-black/50 overflow-hidden">
          <div className="px-4 py-3 border-b border-white/5">
            <p className="text-xs uppercase tracking-widest text-gray-500 font-semibold">Choose a wallet</p>
          </div>
          {WALLETS.map((w) => (
            <button
              key={w.id}
              onClick={() => { connect(w.id); setShowPicker(false); }}
              className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-white/5 transition-colors text-left"
            >
              <span className="text-2xl">{w.icon}</span>
              <div>
                <p className="text-sm font-semibold text-white">{w.name}</p>
                <p className="text-xs text-gray-500">{w.desc}</p>
              </div>
            </button>
          ))}
        </div>
      )}

      {error && (
        <p role="alert" className="max-w-xs text-right text-xs text-red-400 mt-1">
          {error}
        </p>
      )}
    </div>
  );
}
