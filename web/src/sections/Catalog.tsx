import React, { useEffect, useState } from "react";
import { fetchCatalog } from "../api/resources.js";
import { DEMO_RESOURCES } from "../types/index.js";
import type { Resource } from "../types/index.js";

function ResourceCard({ resource: r }: { resource: Resource }) {
  return (
    <div className="p-6 rounded-2xl border border-white/8 bg-white/[0.03] card-hover flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold text-base leading-snug">{r.title}</h3>
        <span className="shrink-0 text-xs font-bold text-violet-300 bg-violet-500/15 px-2.5 py-1 rounded-full">
          {r.price} USDC
        </span>
      </div>

      {r.publisherName && (
        <p className="text-sm text-gray-500">by {r.publisherName}</p>
      )}

      <div className="flex flex-wrap gap-1.5 mt-auto">
        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
          r.verificationStatus === "verified"
            ? "bg-emerald-500/15 text-emerald-400"
            : r.verificationStatus === "rejected"
            ? "bg-red-500/15 text-red-400"
            : "bg-gray-500/15 text-gray-400"
        }`}>
          {r.verificationStatus}
        </span>
        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
          r.onchainStatus === "registered"
            ? "bg-indigo-500/15 text-indigo-400"
            : "bg-gray-500/15 text-gray-400"
        }`}>
          {r.onchainStatus === "registered" ? "on-chain ✓" : r.onchainStatus}
        </span>
        <span className="text-xs px-2 py-0.5 rounded-full font-medium bg-gray-500/10 text-gray-500">
          {r.resourceType}
        </span>
      </div>

      <button
        onClick={() => navigator.clipboard.writeText(r.accessUrl)}
        className="mt-1 w-full py-2 rounded-xl border border-violet-500/25 bg-violet-500/10 hover:bg-violet-500/20 text-violet-300 text-sm font-medium transition-colors"
      >
        Copy Access URL
      </button>
    </div>
  );
}

export function Catalog() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [status, setStatus] = useState<"loading" | "success">("loading");
  const [isDemo, setIsDemo] = useState(false);

  useEffect(() => {
    fetchCatalog()
      .then((data) => {
        if (data.length === 0) {
          setResources(DEMO_RESOURCES);
          setIsDemo(true);
        } else {
          setResources(data);
        }
        setStatus("success");
      })
      .catch(() => {
        setResources(DEMO_RESOURCES);
        setIsDemo(true);
        setStatus("success");
      });
  }, []);

  return (
    <section id="catalog" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            The <span className="gradient-text">Vault</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Browse published resources. Pay USDC on Stellar to unlock access — no account needed.
          </p>
        </div>

        {status === "loading" && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-48 rounded-2xl border border-white/8 bg-white/[0.03] animate-pulse" />
            ))}
          </div>
        )}

        {isDemo && status === "success" && (
          <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-300 text-sm">
            <span>⚡</span> Showing demo resources — connect the backend for live data
          </div>
        )}

        {status === "success" && resources.length === 0 && (
          <div className="text-center py-20">
            <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-violet-500/10 flex items-center justify-center text-4xl">📦</div>
            <p className="text-lg font-semibold text-gray-300 mb-2">The vault is empty</p>
            <p className="text-gray-500 text-sm">No resources published yet. Be the first.</p>
          </div>
        )}

        {status === "success" && resources.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resources.map((r) => (
              <ResourceCard key={r.id} resource={r} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
