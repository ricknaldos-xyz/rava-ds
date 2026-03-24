"use client";

import { useEffect, useRef } from "react";

const footerNavProduct = [
  { label: "Vaults", href: "/vaults" },
  { label: "Docs", href: "/docs" },
];

const footerNavResources = [
  { label: "Ravariant Labs", href: "#" },
  { label: "GitHub", href: "#" },
];

const footerNavLegal = [
  { label: "Terms of Use", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Risk Disclosures", href: "/risk" },
];

export default function FooterSection() {
  const vantaRef = useRef<HTMLDivElement>(null);
  const vantaEffect = useRef<any>(null);

  useEffect(() => {
    function tryInit(attempts: number) {
      const w = window as any;
      if (!w.p5 || !w.VANTA?.TOPOLOGY) {
        if (attempts > 0) setTimeout(() => tryInit(attempts - 1), 500);
        return;
      }
      if (vantaEffect.current) return;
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
        if (attempts > 0) setTimeout(() => tryInit(attempts - 1), 500);
      }
    }
    tryInit(20);
    return () => {
      if (vantaEffect.current) {
        vantaEffect.current.destroy();
        vantaEffect.current = null;
      }
    };
  }, []);

  return (
    <footer
      id="footer"
      style={{
        background: "#26E994",
        paddingTop: "48px",
        paddingBottom: "16px",
      }}
    >
      {/* ===== CONTACT INFO (orange bg) ===== */}
      <div
        className="flex flex-col gap-5 md:gap-8 md:flex-row md:flex-wrap md:justify-between"
        style={{ padding: "0 20px 48px" }}
      >
        <div>
          <p
            className="uppercase font-mono"
            style={{
              fontSize: "10px",
              letterSpacing: "-0.2px",
              lineHeight: 1.5,
              color: "#0A1114",
            }}
          >
            Get in touch
            <br />
            to learn more
          </p>
        </div>
        <div>
          <p
            className="uppercase font-mono"
            style={{ fontSize: "10px", color: "#0A1114", opacity: 0.5, marginBottom: "4px" }}
          >
            Phone
          </p>
          <p style={{ fontSize: "16px", color: "#0A1114" }}>+1 703 810 3320</p>
        </div>
        <div>
          <div style={{ marginBottom: "16px" }}>
            <p
              className="uppercase font-mono"
              style={{ fontSize: "10px", color: "#0A1114", opacity: 0.5, marginBottom: "4px" }}
            >
              General Inquiries
            </p>
            <p style={{ fontSize: "16px", color: "#0A1114" }}>general@rava.money</p>
          </div>
          <div>
            <p
              className="uppercase font-mono"
              style={{ fontSize: "10px", color: "#0A1114", opacity: 0.5, marginBottom: "4px" }}
            >
              Press
            </p>
            <p style={{ fontSize: "16px", color: "#0A1114" }}>press@rava.money</p>
          </div>
        </div>
      </div>

      {/* ===== NEWSLETTER (orange bg) ===== */}
      <div style={{ padding: "0 20px 48px" }}>
        <p
          className="uppercase font-mono"
          style={{ fontSize: "10px", color: "#0A1114", opacity: 0.5, marginBottom: "12px" }}
        >
          Sign up for updates
        </p>
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center">
          <input
            type="email"
            placeholder="Enter your email"
            style={{
              background: "transparent",
              border: "none",
              borderBottom: "1px solid rgba(10,17,20,0.2)",
              height: "56px",
              width: "100%",
              fontSize: "clamp(16px, 2.5vw, 28px)",
              fontWeight: 400,
              color: "#0A1114",
              outline: "none",
              fontFamily: "inherit",
            }}
          />
          <button
            type="submit"
            className="shrink-0 self-start sm:self-auto"
            style={{
              background: "lab(13.0536% -10.7839 -5.5266)",
              color: "#26E994",
              border: "none",
              borderRadius: "9999px",
              height: "48px",
              padding: "0 28px",
              fontSize: "16px",
              fontWeight: 500,
              cursor: "pointer",
              fontFamily: "inherit",
            }}
          >
            Subscribe
          </button>
        </div>
      </div>

      {/* ===== ONE SINGLE DARK BLOCK (nav + info + SHIFT5) ===== */}
      <div style={{ padding: "0 16px", marginBottom: "16px" }}>
        <div
          ref={vantaRef}
          style={{
            background: "#0b1518",
            borderRadius: "8px",
            padding: "40px 20px 32px",
            color: "#26E994",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            minHeight: "auto",
            position: "relative",
            overflow: "hidden",
          }}
          className="md:!p-[56px_40px_40px]"
        >
          {/* Dark overlay — must sit above Vanta canvas */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "rgba(0, 0, 0, 0.45)",
              pointerEvents: "none",
              zIndex: 1,
              borderRadius: "8px",
            }}
          />

          {/* --- TOP: Navigation + Social — aligned right --- */}
          <div className="flex justify-end" style={{ position: "relative", zIndex: 2 }}>
            <div>
              {/* Nav columns */}
              <div className="flex flex-wrap gap-x-12 gap-y-6 justify-end">
                {/* Product */}
                <div style={{ textAlign: "right" }}>
                  <h4
                    className="uppercase font-mono"
                    style={{
                      color: "#26E994",
                      fontSize: "10px",
                      fontWeight: 400,
                      letterSpacing: "0.05em",
                      opacity: 0.5,
                      marginBottom: "16px",
                    }}
                  >
                    Product
                  </h4>
                  <ul>
                    {footerNavProduct.map((item) => (
                      <li key={item.label} style={{ marginBottom: "8px" }}>
                        <a
                          href={item.href}
                          className="hover:opacity-70 transition-opacity"
                          style={{ color: "#26E994", fontSize: "16px", lineHeight: 1.6 }}
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Resources */}
                <div style={{ textAlign: "right" }}>
                  <h4
                    className="uppercase font-mono"
                    style={{
                      color: "#26E994",
                      fontSize: "10px",
                      fontWeight: 400,
                      letterSpacing: "0.05em",
                      opacity: 0.5,
                      marginBottom: "16px",
                    }}
                  >
                    Resources
                  </h4>
                  <ul>
                    {footerNavResources.map((item) => (
                      <li key={item.label} style={{ marginBottom: "8px" }}>
                        <a
                          href={item.href}
                          className="hover:opacity-70 transition-opacity"
                          style={{ color: "#26E994", fontSize: "16px", lineHeight: 1.6 }}
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Legal */}
                <div style={{ textAlign: "right" }}>
                  <h4
                    className="uppercase font-mono"
                    style={{
                      color: "#26E994",
                      fontSize: "10px",
                      fontWeight: 400,
                      letterSpacing: "0.05em",
                      opacity: 0.5,
                      marginBottom: "16px",
                    }}
                  >
                    Legal
                  </h4>
                  <ul>
                    {footerNavLegal.map((item) => (
                      <li key={item.label} style={{ marginBottom: "8px" }}>
                        <a
                          href={item.href}
                          className="hover:opacity-70 transition-opacity"
                          style={{ color: "#26E994", fontSize: "16px", lineHeight: 1.6 }}
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Social icons — right aligned */}
              <div className="flex items-center gap-4 justify-end" style={{ marginTop: "24px" }}>
              {/* X (Twitter) */}
              <a href="https://x.com/aborrava" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)" className="hover:opacity-70 transition-opacity">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#26E994">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              {/* GitHub */}
              <a href="https://github.com/AborRava" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:opacity-70 transition-opacity">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#26E994">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
              </div>
            </div>
          </div>

          {/* --- BOTTOM: Giant RAVA logo --- */}
          <div style={{ marginTop: "40px", position: "relative", zIndex: 2 }}>
            {/* Giant RAVA logo */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brandkit/logos/svg/rava-green-dark.svg"
              alt="RAVA"
              style={{ width: "100%", maxWidth: "100%", height: "auto" }}
            />
          </div>
        </div>
      </div>

      {/* ===== COPYRIGHT ===== */}
      <div
        className="font-mono"
        style={{
          padding: "16px 20px 0",
          fontSize: "10px",
          letterSpacing: "-0.2px",
          lineHeight: 1.33,
          color: "#0A1114",
          opacity: 0.5,
          textAlign: "center",
        }}
      >
        &copy; 2026 Rava. All rights reserved.
      </div>

    </footer>
  );
}
