import React, { useEffect, useState } from "react";
import { WalletButton } from "./WalletButton.js";
import { useWalletConnection } from "../hooks/useWalletConnection.js";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const wallet = useWalletConnection();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? "bg-[#0a0a0f]/90 backdrop-blur-md border-b border-white/5" : ""
    }`}>
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-white font-bold text-sm">
            F
          </div>
          <span className="font-semibold text-lg tracking-tight">FlowCred Network</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm text-gray-400">
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
          <a href="#catalog" className="hover:text-white transition-colors">Catalog</a>
          <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
        </div>
        <WalletButton wallet={wallet} />
      </div>
    </nav>
  );
}
