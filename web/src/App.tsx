import React from "react";
import InfraBackground from "./components/InfraBackground.js";
import { Nav } from "./components/Nav.js";
import { Hero } from "./sections/Hero.js";
import { Features } from "./sections/Features.js";
import { HowItWorks } from "./sections/HowItWorks.js";
import { Catalog } from "./sections/Catalog.js";
import { FAQ } from "./sections/FAQ.js";
import { CTA } from "./sections/CTA.js";
import { Footer } from "./sections/Footer.js";

export default function App() {
  return (
    <>
      {/* Global infra background — fixed, visible across all sections */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <InfraBackground />
        <div className="absolute inset-0 bg-[#0a0a0f]/55" />
      </div>

      <div className="relative z-10">
        <Nav />
        <Hero />
        <Features />
        <HowItWorks />
        <Catalog />
        <FAQ />
        <CTA />
        <Footer />
      </div>
    </>
  );
}
