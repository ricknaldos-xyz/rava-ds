"use client";

import { useEffect, useRef, useState } from "react";

import Script from "next/script";

export default function HeroSection() {
  const vantaRef = useRef<HTMLDivElement>(null);
  const vantaEffect = useRef<ReturnType<typeof Object> | null>(null);
  const [p5Ready, setP5Ready] = useState(false);
  const [vantaReady, setVantaReady] = useState(false);

  useEffect(() => {
    if (!p5Ready || !vantaReady || !vantaRef.current || vantaEffect.current) return;

    function tryInit(attempts: number) {
      const w = window as any;
      // Both p5 constructor AND VANTA.TOPOLOGY must be fully available
      if (!w.p5 || !w.VANTA?.TOPOLOGY) {
        if (attempts > 0) setTimeout(() => tryInit(attempts - 1), 300);
        return;
      }
      try {
        vantaEffect.current = w.VANTA.TOPOLOGY({
          el: vantaRef.current,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200.0,
          minWidth: 200.0,
          scale: 1.0,
          scaleMobile: 1.0,
          color: 0x26e994,
          backgroundColor: 0x0b1518,
          p5: w.p5,
        });
      } catch {
        if (attempts > 0) setTimeout(() => tryInit(attempts - 1), 300);
      }
    }

    tryInit(15);

    return () => {
      if (vantaEffect.current) {
        (vantaEffect.current as any).destroy();
        vantaEffect.current = null;
      }
    };
  }, [p5Ready, vantaReady]);

  return (
    <>
      <Script
        src="https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.6.0/p5.min.js"
        strategy="afterInteractive"
        onLoad={() => setP5Ready(true)}
      />
      <Script
        src="https://cdn.jsdelivr.net/npm/vanta@0.5.24/dist/vanta.topology.min.js"
        strategy="afterInteractive"
        onLoad={() => setVantaReady(true)}
      />

      <section
        ref={vantaRef}
        style={{
          background: "lab(13.0536% -10.7839 -5.5266)",
          height: "calc(100vh / var(--zoom, 1))",
          minHeight: "600px",
          position: "relative",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px 20px 20px",
        }}
      >
        {/* Dark overlay for text readability */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(0, 0, 0, 0.45)",
            pointerEvents: "none",
            zIndex: 1,
          }}
        />

        {/* Top row: description right-aligned, vertically centered in its space */}
        <div className="flex-1 flex items-center justify-end" style={{ position: "relative", zIndex: 2 }}>
          <p
            style={{
              fontSize: "clamp(13px, 2.5vw, 18px)",
              fontWeight: 400,
              lineHeight: 1.6,
              color: "#ffffff",
              maxWidth: "clamp(160px, 30vw, 220px)",
              textAlign: "right",
            }}
          >
            Asset managers put up first loss capital. That attracts LP deposits.
            The vault uses that capital to buy RWA tokens at a discount when
            holders need to exit. Everyone earns the spread when tokens redeem at
            NAV.
          </p>
        </div>

        {/* Bottom: title left */}
        <h1
          className="pr-[120px] md:pr-0"
          style={{
            fontSize: "clamp(36px, 7vw, 96px)",
            fontWeight: 400,
            lineHeight: 1.08,
            letterSpacing: "clamp(-1px, -0.15vw, -2px)",
            color: "#fff",
            maxWidth: "850px",
            position: "relative",
            zIndex: 2,
          }}
        >
          Liquidation vaults
          <br />
          for real world assets
        </h1>

        {/* CTA block — bottom right corner */}
        <a
          href="/platform"
          style={{
            position: "absolute",
            bottom: 0,
            right: 0,
            width: "clamp(100px, 30vw, 280px)",
            height: "clamp(100px, 30vw, 280px)",
            background: "#26E994",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "clamp(10px, 2.5vw, 24px)",
            zIndex: 3,
          }}
        >
          <div style={{ alignSelf: "flex-end" }}>
            <svg
              className="w-[50px] h-[50px] md:w-[90px] md:h-[90px]"
              viewBox="0 0 120 120"
              fill="none"
            >
              <path
                d="M30 90L82 38"
                stroke="#0A1114"
                strokeWidth="14"
                strokeLinecap="square"
              />
              <path
                d="M44 30H90V76"
                stroke="#0A1114"
                strokeWidth="14"
                strokeLinecap="square"
              />
            </svg>
          </div>
          <p
            style={{
              fontSize: "clamp(12px, 2vw, 16px)",
              fontWeight: 400,
              lineHeight: 1.6,
              color: "#0A1114",
            }}
          >
            Launch App →
          </p>
        </a>
      </section>
    </>
  );
}
