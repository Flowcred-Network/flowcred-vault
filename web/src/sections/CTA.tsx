import React from "react";

export function CTA() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <div className="relative p-12 rounded-3xl border border-violet-500/20 bg-gradient-to-br from-violet-500/10 via-fuchsia-500/5 to-transparent overflow-hidden">
          <div className="absolute inset-0 hero-glow opacity-50" />
          <h2 className="relative text-4xl md:text-5xl font-extrabold mb-4">
            Ready to monetize your{" "}
            <span className="gradient-text">digital work?</span>
          </h2>
          <p className="relative text-gray-400 text-lg mb-8 max-w-xl mx-auto">
            Publish your first resource in minutes. AI agents and humans will pay
            USDC directly to your Stellar wallet.
          </p>
          <div className="relative flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#catalog"
              className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 font-semibold transition-all shadow-lg shadow-violet-500/25"
            >
              Explore the Vault
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 font-semibold transition-all"
            >
              View on GitHub ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
