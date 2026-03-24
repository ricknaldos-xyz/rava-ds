"use client";

import { useEffect, useCallback } from "react";
import Header from "./components/Header";
import HeroSection from "./components/sections/HeroSection";
import StatementSection from "./components/sections/StatementSection";
import SolutionsSection from "./components/sections/SolutionsSection";
import CoreMechanismSection from "./components/sections/CoreMechanismSection";
import VaultTypesSection from "./components/sections/VaultTypesSection";
import RiskPricingSection from "./components/sections/RiskPricingSection";
import IssuersSection from "./components/sections/IssuersSection";
import CtaSection from "./components/sections/CtaSection";
import FooterSection from "./components/sections/FooterSection";

export default function Home() {
  const updateZoom = useCallback(() => {
    const w = window.innerWidth;
    const z = w > 1440 ? w / 1440 : 1;
    (document.documentElement.style as any).zoom = String(z);
    document.documentElement.style.setProperty("--zoom", String(z));
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
    updateZoom();
    window.addEventListener("resize", updateZoom);
    return () => window.removeEventListener("resize", updateZoom);
  }, [updateZoom]);

  return (
    <>
      <Header />

      <main id="main">
        <HeroSection />
        <StatementSection />
        <SolutionsSection />
        <CoreMechanismSection />
        <VaultTypesSection />
        <RiskPricingSection />
        <IssuersSection />
        <CtaSection />
      </main>

      <FooterSection />
    </>
  );
}
