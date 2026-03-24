"use client";

import { useEffect, useRef } from "react";

export default function StatementSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const sticky = stickyRef.current;
    if (!section || !sticky) return;

    const chars = sticky.querySelectorAll<HTMLSpanElement>(".stmt-char");

    const handleScroll = () => {
      const rect = section.getBoundingClientRect();
      const sectionTop = rect.top;
      const sectionHeight = rect.height;
      const windowHeight = window.innerHeight;

      // Progress: 0 when section top hits viewport bottom, 1 when section bottom hits viewport top
      // Subtract one screen height so progress completes before sticky unsticks
      const scrollable = sectionHeight - windowHeight;
      const scrolled = -sectionTop;
      const progress = Math.min(Math.max(scrolled / scrollable, 0), 1);

      const total = chars.length;
      chars.forEach((char, i) => {
        // Each char has its own threshold spread across 0–0.85 of progress
        const charThreshold = (i / total) * 0.85;
        // Smooth fade: 0.08 → 1 over a small range
        const charProgress = Math.min(
          Math.max((progress - charThreshold) / 0.06, 0),
          1
        );
        const opacity = 0.08 + charProgress * 0.92;
        const ty = (1 - charProgress) * 4;
        char.style.opacity = String(opacity);
        char.style.transform = `translateY(${ty}px)`;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const text = "Everyone earns the spread when tokens redeem at NAV.";
  const words = text.split(" ");

  return (
    <section
      ref={sectionRef}
      style={{
        background: "lab(13.0536% -10.7839 -5.5266)",
        height: "calc(300vh / var(--zoom, 1))",
        position: "relative",
      }}
    >
      <div
        ref={stickyRef}
        style={{
          position: "sticky",
          top: 0,
          height: "calc(100vh / var(--zoom, 1))",
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          padding: "clamp(48px, 12vw, 173px) 20px",
        }}
      >
        <p
          style={{
            fontSize: "clamp(32px, 9vw, 130px)",
            fontWeight: 400,
            lineHeight: 1.05,
            letterSpacing: "clamp(-1px, -0.3vw, -3px)",
            textAlign: "left",
            maxWidth: "1200px",
          }}
        >
          {words.map((word, wi) => (
            <span key={wi} style={{ display: "inline-block", marginRight: "0.3em" }}>
              {word.split("").map((char, ci) => (
                <span
                  key={ci}
                  className="stmt-char"
                  style={{
                    display: "inline-block",
                    color: "#E9EDF2",
                    opacity: 0.08,
                    transition: "none",
                  }}
                >
                  {char}
                </span>
              ))}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
