import React from "react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-16 overflow-hidden">
      {/* subtle dark overlay so text stays readable */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f]/60 via-[#0a0a0f]/40 to-[#0a0a0f]/80 pointer-events-none" />

      {/* bg grid */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Brand name */}
      <div className="relative mb-4">
        <h1 className="text-6xl md:text-[90px] lg:text-[120px] font-black tracking-tighter leading-none select-none">
          <span className="gradient-text drop-shadow-2xl">FlowCred Network</span>
        </h1>
        <div className="absolute -inset-8 bg-violet-500/10 blur-3xl rounded-full -z-10" />
      </div>

      {/* badge */}
      <div className="relative mb-5 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-sm font-medium">
        <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
        Built on Stellar · Instant USDC Payments
      </div>

      {/* tagline */}
      <p className="relative max-w-2xl text-lg md:text-xl text-gray-300 mb-14 leading-relaxed">
        The payment-native vault where creators monetize digital work and AI agents
        pay USDC to access it — no accounts, no middleman, one URL.
      </p>

      {/* scroll hint */}
      <div className="relative mt-14 flex flex-col items-center gap-2 text-gray-600 text-xs">
        <span>Scroll to explore</span>
        <div className="w-px h-8 bg-gradient-to-b from-gray-600 to-transparent animate-pulse" />
      </div>
    </section>
  );
}
