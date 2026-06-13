import { useCallback, useEffect, useState } from "react";

export type WalletStatus = "restoring" | "disconnected" | "connected" | "error";
export type WalletId = "freighter" | "lobstr";

export interface WalletState {
  status: WalletStatus;
  address: string | null;
  walletId: WalletId | null;
  error: string | null;
  connect: (id: WalletId) => Promise<void>;
  disconnect: () => void;
}

const STORAGE_KEY_ADDRESS = "flowcred-wallet-address";
const STORAGE_KEY_WALLET = "flowcred-wallet-id";

export function useWalletConnection(): WalletState {
  const [status, setStatus] = useState<WalletStatus>("restoring");
  const [address, setAddress] = useState<string | null>(null);
  const [walletId, setWalletId] = useState<WalletId | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Restore on mount
  useEffect(() => {
    const storedAddress = localStorage.getItem(STORAGE_KEY_ADDRESS);
    const storedWallet = localStorage.getItem(STORAGE_KEY_WALLET) as WalletId | null;
    if (storedAddress && storedWallet) {
      setAddress(storedAddress);
      setWalletId(storedWallet);
      setStatus("connected");
    } else {
      setStatus("disconnected");
    }
  }, []);

  const connect = useCallback(async (id: WalletId) => {
    setError(null);

    try {
      let pubKey: string | null = null;

      if (id === "freighter") {
        const api = (window as any).freighterApi;
        if (!api) throw new Error("Freighter extension not found. Install it from freighter.app");
        const connected = await api.isConnected();
        if (!connected) throw new Error("Freighter is locked. Open the extension and unlock it.");
        pubKey = await api.getPublicKey();
      } else if (id === "lobstr") {
        // Lobstr injects window.lobstrApi or window.lobstr
        const api = (window as any).lobstrApi ?? (window as any).lobstr;
        if (!api) throw new Error("Lobstr extension not found. Install it from lobstr.co/connect");
        pubKey = await api.getPublicKey?.() ?? await api.getAddress?.();
      }

      if (!pubKey) throw new Error("Could not retrieve public key.");

      localStorage.setItem(STORAGE_KEY_ADDRESS, pubKey);
      localStorage.setItem(STORAGE_KEY_WALLET, id);
      setAddress(pubKey);
      setWalletId(id);
      setStatus("connected");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to connect wallet.";
      setError(msg);
      setStatus("error");
    }
  }, []);

  const disconnect = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY_ADDRESS);
    localStorage.removeItem(STORAGE_KEY_WALLET);
    setAddress(null);
    setWalletId(null);
    setStatus("disconnected");
    setError(null);
  }, []);

  return { status, address, walletId, error, connect, disconnect };
}
