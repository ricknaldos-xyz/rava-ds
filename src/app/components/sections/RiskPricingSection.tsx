"use client";

import { useState, useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  useSpring,
  AnimatePresence,
} from "framer-motion";

/* ═══════════════════════════════════════════════════════════
   RISK PRICING — Scroll-driven orbiting stepper
   Adapted from ThinkDifferentSection (new-seccion-rava)
   ═══════════════════════════════════════════════════════════ */

const factors = [
  {
    index: 1,
    title: "Proxy basket",
    text: "Each tokenized asset is mapped to publicly traded equivalents (BDCs, CEFs, mREITs) with decades of return history. The vault uses CVaR on the proxy basket to anchor the discount.",
  },
  {
    index: 2,
    title: "Redemption signal",
    text: "The vault monitors fund redemption queues and gates. Longer queue means more selling pressure, wider discount.",
  },
  {
    index: 3,
    title: "NAV buffer",
    text: "Cash reserves as a percentage of fund AUM. Lower buffer means the fund has less room to absorb redemptions, wider discount.",
  },
  {
    index: 4,
    title: "Supply signal",
    text: "Onchain token supply changes. Sudden minting or burning indicates structural shifts, discount adjusts.",
  },
];

/* Fade circles when near 90° (bottom of arc, behind viewport) */
function circleOpacity(angleDeg: number): number {
  const n = ((angleDeg % 360) + 360) % 360;
  const dist = Math.min(Math.abs(n - 90), 360 - Math.abs(n - 90));
  if (dist < 50) return dist / 50;
  return 1;
}

export default function RiskPricingSection() {
  const targetRef = useRef<HTMLDivElement>(null);

  // ── Manual scroll progress — immune to CSS zoom issues ──
  const rawProgress = useMotionValue(0);

  useEffect(() => {
    function onScroll() {
      const el = targetRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // progress: 0 when top hits viewport top, 1 when bottom hits viewport bottom
      const p = -rect.top / (rect.height - vh);
      rawProgress.set(Math.max(0, Math.min(1, p)));
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [rawProgress]);

  // ── Spring-smoothed scroll for fluid, organic motion ──
  const smoothProgress = useSpring(rawProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.0005,
  });

  // Responsive values
  const radiusRef = useRef(620);
  const [radius, setRadius] = useState(620);
  const [circleSize, setCircleSize] = useState(80);

  useEffect(() => {
    function update() {
      const w = window.innerWidth;
      const r = w >= 1440 ? w * 0.425 : w >= 1024 ? w * 0.45 : w * 0.625;
      radiusRef.current = r;
      setRadius(r);
      setCircleSize(w < 640 ? 52 : 80);
    }
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Step detection + auto-snap + transition tracking for pointer blink
  // 4 steps: thresholds at ~0.22, ~0.44, ~0.66
  const [activeStep, setActiveStep] = useState(0);
  const [inTransition, setInTransition] = useState(false);
  const prevStepRef = useRef(0);

  useEffect(() => {
    let snapTimeout: ReturnType<typeof setTimeout>;

    const unsub = rawProgress.on("change", (v: number) => {
      const step = v >= 0.72 ? 3 : v >= 0.48 ? 2 : v >= 0.24 ? 1 : 0;
      if (step !== prevStepRef.current) {
        prevStepRef.current = step;
        setActiveStep(step);
      }

      // Track if we're inside a transition zone
      const transitioning =
        (v > 0.18 && v < 0.24) ||
        (v > 0.42 && v < 0.48) ||
        (v > 0.66 && v < 0.72);
      setInTransition(transitioning);

      // Auto-snap when scroll stops in a transition zone
      clearTimeout(snapTimeout);
      const inT1 = v > 0.18 && v < 0.24;
      const inT2 = v > 0.42 && v < 0.48;
      const inT3 = v > 0.66 && v < 0.72;
      if (inT1 || inT2 || inT3) {
        snapTimeout = setTimeout(() => {
          const el = targetRef.current;
          if (!el) return;
          const rect = el.getBoundingClientRect();
          const range = rect.height - window.innerHeight;
          let snapTo: number;
          if (inT1) snapTo = v < 0.21 ? 0.12 : 0.30;
          else if (inT2) snapTo = v < 0.45 ? 0.36 : 0.54;
          else snapTo = v < 0.69 ? 0.60 : 0.78;
          window.scrollTo({
            top: window.scrollY + rect.top + snapTo * range,
            behavior: "smooth",
          });
        }, 100);
      }
    });

    return () => {
      unsub();
      clearTimeout(snapTimeout);
    };
  }, [rawProgress]);

  const CIRCLE_TOP = circleSize < 60 ? 60 : 120;

  // ── Angle keyframes for 4 circles ──
  // Each circle rests at -90° (top) during its active step
  const angle1 = useTransform(
    smoothProgress,
    [0, 0.18, 0.24, 0.42, 0.48, 0.66, 0.72, 1],
    [-90, -90, -150, -150, -210, -210, -270, -270]
  );
  const angle2 = useTransform(
    smoothProgress,
    [0, 0.18, 0.24, 0.42, 0.48, 0.66, 0.72, 1],
    [-30, -30, -90, -90, -150, -150, -210, -210]
  );
  const angle3 = useTransform(
    smoothProgress,
    [0, 0.18, 0.24, 0.42, 0.48, 0.66, 0.72, 1],
    [30, 30, -30, -30, -90, -90, -150, -150]
  );
  const angle4 = useTransform(
    smoothProgress,
    [0, 0.18, 0.24, 0.42, 0.48, 0.66, 0.72, 1],
    [90, 90, 30, 30, -30, -30, -90, -90]
  );

  // Angle → pixel position
  const toX = (a: number) => radiusRef.current * Math.cos((a * Math.PI) / 180);
  const toY = (a: number) =>
    CIRCLE_TOP + radiusRef.current + radiusRef.current * Math.sin((a * Math.PI) / 180);

  const x1 = useTransform(angle1, toX),
    y1 = useTransform(angle1, toY),
    o1 = useTransform(angle1, circleOpacity);
  const x2 = useTransform(angle2, toX),
    y2 = useTransform(angle2, toY),
    o2 = useTransform(angle2, circleOpacity);
  const x3 = useTransform(angle3, toX),
    y3 = useTransform(angle3, toY),
    o3 = useTransform(angle3, circleOpacity);
  const x4 = useTransform(angle4, toX),
    y4 = useTransform(angle4, toY),
    o4 = useTransform(angle4, circleOpacity);

  const activeContent = factors[activeStep];
  const LINE_HEIGHT = circleSize < 60 ? 50 : 140;
  const STAR_SIZE = circleSize < 60 ? 32 : 46;
  const CONTENT_TOP = CIRCLE_TOP + circleSize + LINE_HEIGHT + STAR_SIZE + 12;

  const circlesData = [
    { idx: 1, x: x1, y: y1, o: o1 },
    { idx: 2, x: x2, y: y2, o: o2 },
    { idx: 3, x: x3, y: y3, o: o3 },
    { idx: 4, x: x4, y: y4, o: o4 },
  ];

  // Smooth spring config for color transitions
  const colorSpring = {
    type: "spring" as const,
    stiffness: 200,
    damping: 25,
  };

  return (
    <section
      ref={targetRef}
      className="relative block overflow-clip"
      style={{ height: "450vh", background: "lab(13.0536% -10.7839 -5.5266)" }}
    >
      <div className="sticky top-0 overflow-hidden" style={{ height: "100vh", background: "lab(13.0536% -10.7839 -5.5266)", borderBottom: "1px solid rgba(233,237,242,0.1)" }}>
        {/* Heading */}
        <motion.h2
          className="z-20 relative"
          style={{
            fontSize: "clamp(28px, 5vw, 48px)",
            fontWeight: 400,
            lineHeight: 1.05,
            letterSpacing: "-0.96px",
            color: "#E9EDF2",
            paddingTop: "clamp(80px, 14vh, 200px)",
            paddingLeft: "clamp(24px, 5vw, 72px)",
            paddingRight: "clamp(24px, 5vw, 72px)",
          }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] as const }}
        >
          How the vault
          <br />
          prices risk
        </motion.h2>

        {/* Carousel area */}
        <div
          className="relative w-full"
          style={{ marginTop: "-20px" }}
        >
          {/* ── Arc border ── */}
          {(() => {
            const arcR = radius * 0.9;
            return (
              <div
                className="absolute left-1/2 rounded-full border pointer-events-none"
                style={{
                  width: arcR * 2,
                  height: arcR * 2,
                  top: CIRCLE_TOP + circleSize,
                  marginLeft: -arcR,
                  borderColor: "rgba(233,233,233,0.12)",
                }}
              />
            );
          })()}

          {/* ── Orbiting circles ── */}
          {circlesData.map(({ idx, x, y, o }) => {
            const isActive = activeStep === idx - 1;
            return (
              <motion.div
                key={idx}
                className="absolute rounded-full flex items-center justify-center"
                style={{
                  width: circleSize,
                  height: circleSize,
                  left: "50%",
                  top: 0,
                  x,
                  y,
                  opacity: o,
                  marginLeft: -circleSize / 2,
                  marginTop: -circleSize / 2,
                }}
                animate={{
                  backgroundColor: isActive ? "#26E994" : "rgba(0,0,0,0)",
                  borderWidth: 1,
                  borderColor: isActive
                    ? "#26E994"
                    : "rgba(233,233,233,0.25)",
                  scale: isActive ? 1 : 0.9,
                }}
                transition={colorSpring}
              >
                <motion.span
                  animate={{
                    color: isActive ? "#0A1114" : "rgba(233,233,233,0.6)",
                  }}
                  transition={colorSpring}
                  style={{
                    fontSize: circleSize < 60 ? "1.5rem" : "2.5rem",
                    fontWeight: isActive ? 500 : 400,
                  }}
                >
                  {idx}
                </motion.span>
              </motion.div>
            );
          })}

          {/* ── Pointer: line + star ── */}
          <div
            className="absolute z-20"
            style={{
              top: CIRCLE_TOP + circleSize / 2,
              left: 0,
              right: 0,
              display: "flex",
              justifyContent: "center",
              pointerEvents: "none",
            }}
          >
            <motion.div
              className="flex flex-col items-center"
              animate={{ opacity: inTransition ? 0 : 1 }}
              transition={{
                duration: inTransition ? 0.15 : 0.4,
                ease: "easeInOut" as const,
              }}
            >
              <div
                style={{
                  width: 2,
                  height: LINE_HEIGHT,
                  backgroundColor: "#26E994",
                }}
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/icons/risk-pricing.svg"
                alt="Risk pricing"
                width={STAR_SIZE}
                height={STAR_SIZE}
                style={{ marginTop: -2 }}
              />
            </motion.div>
          </div>

          {/* ── Content text ── */}
          <div
            className="absolute left-1/2 transform -translate-x-1/2 flex flex-col items-center px-4"
            style={{ top: CONTENT_TOP, width: "100%", maxWidth: 700 }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeContent.index}
                initial={{ opacity: 0, y: 24, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -16, filter: "blur(4px)" }}
                transition={{
                  duration: 0.45,
                  ease: [0.22, 1, 0.36, 1] as const,
                }}
                className="text-center space-y-6"
              >
                <h5
                  className="font-normal"
                  style={{
                    fontSize: "clamp(24px, 5vw, 36px)",
                    lineHeight: 1.1,
                    color: "#E9EDF2",
                  }}
                >
                  {activeContent.title}
                </h5>
                <p
                  className="font-normal"
                  style={{
                    fontSize: "clamp(15px, 3vw, 18px)",
                    lineHeight: 1.6,
                    color: "#9BA9B6",
                  }}
                >
                  {activeContent.text}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
