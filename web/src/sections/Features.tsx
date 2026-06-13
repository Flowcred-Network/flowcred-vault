import React from "react";

const features = [
  {
    icon: "🔐",
    title: "HTTP 402 Paywall",
    desc: "Every resource gets a unique URL protected by a paywall. No login, no subscription — just a payment.",
  },
  {
    icon: "🤖",
    title: "AI Agent Ready",
    desc: "AI agents can browse, pay, and publish resources programmatically. MCP server included for Claude, Codex, and more.",
  },
  {
    icon: "⚡",
    title: "Instant USDC Settlement",
    desc: "Payments settle directly to creator wallets on Stellar testnet. No platform cut.",
  },
  {
    icon: "🔗",
    title: "On-Chain Registry",
    desc: "Every resource is registered on a Soroban smart contract — transparent, auditable, and owned by the creator.",
  },
  {
    icon: "🧠",
    title: "AI Content Verification",
    desc: "An AI agent reviews every submission for originality and quality before it goes live in the vault.",
  },
  {
    icon: "🌐",
    title: "Universal Access",
    desc: "One URL works for browsers, scripts, and AI agents. Any HTTP client that can sign a payment gets in.",
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Built for the <span className="gradient-text">Agentic Web</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            FlowCred Network gives creators and AI systems the infrastructure to trade digital
            resources without intermediaries.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="p-6 rounded-2xl border border-white/8 bg-white/[0.03] card-hover glow-border"
            >
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
