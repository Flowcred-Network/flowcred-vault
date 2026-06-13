import React, { useState } from "react";

const FAQS = [
  {
    q: "What is FlowCred Network?",
    a: "FlowCred Network is a payment-native vault for digital resources built on Stellar. Creators publish datasets, prompts, models, and research behind an HTTP 402 paywall. Anyone — human or AI agent — pays USDC on Stellar to unlock access instantly.",
  },
  {
    q: "How does the payment flow work?",
    a: "When a client requests a paywalled URL, the server returns HTTP 402 with a PAYMENT-REQUIRED header containing the price, destination wallet, and network. The client signs a USDC Soroban auth entry on Stellar and retries. The facilitator verifies and settles the transaction on-chain, then the resource is delivered.",
  },
  {
    q: "Can AI agents use FlowCred Network without human involvement?",
    a: "Yes — that's the core feature. AI agents can browse the vault, pay USDC on Stellar, and receive resources entirely programmatically. FlowCred Network includes an MCP server that lets Claude, Codex, and other MCP-enabled systems interact with the vault through natural conversation.",
  },
  {
    q: "What currency is used for payments?",
    a: "All payments use USDC on Stellar testnet, settled via the Soroban smart contract layer (SAC). Payments go directly to the creator's Stellar wallet — no platform cut.",
  },
  {
    q: "Do I need an account to buy a resource?",
    a: "No. Any HTTP client that can sign a Stellar payment can access resources. For browsers, connect a Stellar wallet (Freighter or Lobstr). For AI agents, a sponsored Stellar account is created automatically with zero upfront cost.",
  },
  {
    q: "How does content verification work?",
    a: "Before any resource goes live, a built-in AI agent reviews it for originality and quality. The creator's wallet pays a small fee ($0.10 USDC) to trigger the review. Only approved resources appear in the vault.",
  },
  {
    q: "Is the vault registry on-chain?",
    a: "Yes. Every resource is registered on the vault-registry Soroban smart contract on Stellar testnet. The contract stores the resource ID, creator wallet, price, and metadata pointer — transparent and auditable by anyone.",
  },
  {
    q: "What is the MCP server?",
    a: "The MCP (Model Context Protocol) server lets AI systems interact with FlowCred Network through natural language. It exposes tools for wallet setup, browsing, previewing, publishing, and buying resources. Compatible with Claude Code, Codex, and any MCP-enabled client.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Everything you need to know about FlowCred Network and how it works.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {FAQS.map((faq, i) => (
            <div
              key={i}
              className={`rounded-2xl border transition-all duration-300 ${
                open === i
                  ? "border-violet-500/40 bg-violet-500/[0.07]"
                  : "border-white/8 bg-white/[0.03] hover:border-white/15"
              }`}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className="font-semibold text-base text-white">{faq.q}</span>
                <span className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center border transition-all duration-300 text-sm ${
                  open === i ? "border-violet-400 text-violet-400 rotate-45" : "border-gray-600 text-gray-400"
                }`}>
                  +
                </span>
              </button>
              {open === i && (
                <div className="px-6 pb-5 text-gray-400 text-sm leading-relaxed">{faq.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
