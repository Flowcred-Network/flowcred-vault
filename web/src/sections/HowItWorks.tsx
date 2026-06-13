import React from "react";

const steps = [
  { num: "01", title: "Creator uploads a resource", desc: "Store a dataset, prompt, model, or any digital file. Set a price in USDC and publish to the vault." },
  { num: "02", title: "AI verifies the content", desc: "A built-in AI agent reviews the submission for quality and originality before it goes live." },
  { num: "03", title: "Resource is registered on-chain", desc: "Once verified, the resource is anchored to the Soroban vault-registry smart contract on Stellar." },
  { num: "04", title: "Requester gets a 402 response", desc: "Any HTTP client — browser, script, AI agent — hitting the URL receives HTTP 402 with payment details." },
  { num: "05", title: "Payment signed on Stellar", desc: "The client signs a USDC Soroban auth entry and retries. The facilitator verifies and settles on-chain." },
  { num: "06", title: "Resource delivered, USDC transferred", desc: "Creator receives USDC directly to their Stellar wallet. No middleman, no delay." },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-6 bg-white/[0.02]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            How <span className="gradient-text">FlowCred Network</span> Works
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            From upload to payment in six steps. Works the same for humans and AI agents.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((s) => (
            <div key={s.num} className="relative p-6 rounded-2xl border border-white/8 bg-white/[0.03] card-hover">
              <div className="text-5xl font-black text-white/5 absolute top-4 right-5 select-none">{s.num}</div>
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-violet-500/15 text-violet-400 font-bold text-sm mb-4">
                {s.num}
              </div>
              <h3 className="font-semibold text-base mb-2">{s.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
