import React from "react";

const NAV_LINKS = [
  { label: "About", href: "#" },
  { label: "Products", href: "#features" },
  { label: "Resources", href: "#catalog" },
  { label: "Platform", href: "#how-it-works" },
  { label: "Policies", href: "#" },
  { label: "Disclaimer", href: "#" },
];

const SOCIAL_LINKS = [
  { label: "Twitter / X", href: "https://x.com", icon: "𝕏" },
  { label: "Telegram", href: "https://t.me", icon: "✈️" },
  { label: "Discord", href: "https://discord.com", icon: "💬" },
  { label: "GitHub", href: "https://github.com", icon: "🐙" },
  { label: "LinkedIn", href: "https://linkedin.com", icon: "🔗" },
  { label: "YouTube", href: "https://youtube.com", icon: "▶️" },
];

const EXPLORE_LINKS = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "The Vault", href: "#catalog" },
  { label: "FAQ", href: "#faq" },
  { label: "About", href: "#" },
  { label: "Products", href: "#features" },
  { label: "Resources", href: "#catalog" },
  { label: "Platform", href: "#how-it-works" },
  { label: "Policies", href: "#" },
  { label: "Disclaimer", href: "#" },
];

const TECH_TAGS = ["Stellar", "USDC", "Soroban", "AI-Native", "MCP"];

export function Footer() {
  return (
    <footer className="border-t border-white/5 py-16 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start justify-between gap-10">

        {/* left — nav + channels */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2 text-sm">
            {NAV_LINKS.map((item) => (
              <a key={item.label} href={item.href} className="text-gray-500 hover:text-white transition-colors font-medium">
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-2 mt-6">
            <p className="text-xs uppercase tracking-widest text-gray-600 font-semibold mb-1">Channels</p>
            {SOCIAL_LINKS.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-gray-500 hover:text-white transition-colors font-medium">
                <span className="text-base">{s.icon}</span>
                {s.label}
              </a>
            ))}
          </div>
        </div>

        {/* center — brand */}
        <div className="flex flex-col items-center gap-5 text-center flex-1 px-8">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-violet-500/30">
            F
          </div>
          <div>
            <p className="text-2xl font-bold tracking-tight gradient-text mb-1">FlowCred Network</p>
            <p className="text-sm text-gray-500 leading-relaxed max-w-xs">
              The payment network for digital resources — creators, humans, and AI agents all in one vault.
            </p>
          </div>
          <div className="w-px h-8 bg-gradient-to-b from-violet-500/40 to-transparent" />
          <div className="flex flex-wrap justify-center gap-2">
            {TECH_TAGS.map((tag) => (
              <span key={tag} className="px-3 py-1 rounded-full text-xs font-semibold border border-violet-500/20 bg-violet-500/10 text-violet-300">
                {tag}
              </span>
            ))}
          </div>
          <p className="text-xs text-gray-700 mt-2">© 2026 FlowCred Network. All rights reserved.</p>
        </div>

        {/* right — docs + explore */}
        <div className="flex flex-col items-end gap-4">
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <a href="https://docs.flowcred.app" target="_blank" rel="noopener noreferrer" className="hover:text-gray-300 transition-colors">
              FlowCred Docs
            </a>
          </div>

          <div className="max-w-xs text-right border-t border-white/5 pt-4 mt-8 w-full">
            <p className="text-xs uppercase tracking-widest text-gray-600 font-semibold mb-3">Explore</p>
            <div className="flex flex-col gap-2">
              {EXPLORE_LINKS.map((item) => (
                <a key={item.label} href={item.href} className="text-sm text-gray-500 hover:text-white transition-colors font-medium">
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
