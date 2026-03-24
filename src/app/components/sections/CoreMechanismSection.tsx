"use client";

import React, { useEffect, useRef } from "react";

const cardIcons: Record<string, string> = {
  "S/001": "/icons/core-1.svg",
  "S/002": "/icons/core-2.svg",
  "S/003": "/icons/core-3.svg",
  "S/004": "/icons/core-4.svg",
  "S/005": "/icons/core-5.svg",
};

/* ===== DATA ===== */

const services = [
  {
    id: "S/001",
    title: "Manager puts up first loss",
    description:
      "The asset manager deposits subordinated capital into the vault. If the vault takes a loss, this tranche gets hit first.",
  },
  {
    id: "S/002",
    title: "First loss attracts LPs",
    description:
      "Depositors see a vault where someone else loses money before they do. Same yield, less risk. Capital flows in.",
  },
  {
    id: "S/003",
    title: "LP capital fills the vault",
    description:
      "More deposits means deeper liquidity. The vault can handle larger sells and more frequent exits.",
  },
  {
    id: "S/004",
    title: "Vault buys tokens at a discount",
    description:
      "When a holder needs out, the vault bids below NAV. The discount is set by the risk oracle, not the manager.",
  },
  {
    id: "S/005",
    title: "Everyone gets paid",
    description:
      "Tokens redeem at full NAV. The spread between the discount and par is split between LPs and the protocol. The manager earns on their first loss capital too.",
  },
];

/* ===== INTRO (word reveal) ===== */

function IntroBlock() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const words = entry.target.querySelectorAll(".cm-word");
            words.forEach((word, i) => {
              setTimeout(() => word.classList.add("cm-visible"), i * 60);
            });
          }
        });
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const text =
    "A North American team of specialists with profound technical expertise.";
  const words = text.split(" ");

  return (
    <div
      style={{
        padding: "clamp(40px, 8vw, 100px) 20px clamp(48px, 8vw, 100px)",
        background: "lab(13.0536% -10.7839 -5.5266)",
      }}
    >
      <div
        className="lg:grid"
        style={{
          gridTemplateColumns: "repeat(12, 1fr)",
          gap: "0 42px",
        }}
      >
        <div className="lg:col-[5/13]">
          <div ref={containerRef}>
            <p
              style={{
                fontSize: "clamp(26px, 3.82vw, 55px)",
                fontWeight: 500,
                lineHeight: 1.1,
                color: "#9BA9B6",
              }}
            >
              {words.map((word, i) => (
                <span
                  key={i}
                  className="cm-word"
                  style={{
                    display: "inline-block",
                    marginRight: "0.28em",
                    opacity: 0.15,
                    transition: "opacity 0.4s ease",
                  }}
                >
                  {word}
                </span>
              ))}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ===== SERVICE CARD ===== */

function ServiceCard({
  service,
  index,
  isLast,
}: {
  service: (typeof services)[0];
  index: number;
  isLast: boolean;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const iconSrc = cardIcons[service.id];

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) e.target.classList.add("cm-card-visible");
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <li
      ref={ref}
      data-cm-card={index}
      className="cm-card-fade"
      style={{
        position: "sticky",
        zIndex: index + 1,
        borderTop: "1px solid rgba(233,237,242,0.1)",
        background: "lab(13.0536% -10.7839 -5.5266)",
        top: `calc(clamp(100px, 15vw, 172px) + ${index * 24}px)`,
        paddingTop: "clamp(24px, 6vw, 80px)",
        paddingBottom: isLast ? 0 : "clamp(24px, 6vw, 80px)",
      }}
    >
      <div className="flex flex-col lg:flex-row">
        {/* ID label */}
        <div
          className="lg:shrink-0 mb-4 lg:mb-0 lg:pt-1 w-full lg:!w-[14%]"
        >
          <span
            className="font-mono"
            style={{
              fontSize: "11px",
              lineHeight: 1,
              color: "#9BA9B6",
            }}
          >
            {service.id}
          </span>
        </div>

        {/* Content */}
        <div className="w-full lg:!w-[46%] lg:pr-10">
          <h3
            style={{
              fontSize: "clamp(24px, 3.4vw, 48px)",
              fontWeight: 400,
              lineHeight: 1.05,
            }}
          >
            {service.title}
          </h3>

          <p
            style={{
              marginTop: "24px",
              fontSize: "16px",
              lineHeight: 1.6,
              color: "#9BA9B6",
            }}
          >
            {service.description}
          </p>

        </div>

        {/* Graphic block — unique icon per card */}
        <div
          className="mt-8 lg:mt-0 flex justify-center lg:justify-end items-start w-full lg:!w-[40%]"
        >
          <div
            className="flex items-start justify-center"
            style={{
              width: "100%",
              maxWidth: "clamp(200px, 40vw, 380px)",
              color: "#E9EDF2",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={iconSrc}
              alt={service.title}
              width={445}
              height={445}
              style={{ width: "100%", height: "100%", objectFit: "contain" }}
            />
          </div>
        </div>
      </div>
    </li>
  );
}

/* ===== MAIN SECTION ===== */

export default function CoreMechanismSection() {
  return (
    <>

      {/* Services */}
      <section style={{ background: "lab(13.0536% -10.7839 -5.5266)", color: "#E9EDF2" }}>

        <div
          style={{
            maxWidth: "100%",
            margin: "0",
            padding: "0 clamp(20px, 4vw, 40px)",
          }}
        >
          {/* Top spacing — not sticky, scrolls away */}
          <div style={{ height: "clamp(80px, 12vw, 148px)" }} />

          {/* Section heading — sticky, sits behind cards so they cover it */}
          <div
            style={{
              position: "sticky",
              top: "clamp(48px, 8vw, 72px)",
              zIndex: 0,
              paddingBottom: "48px",
            }}
          >
            <h2
              style={{
                fontSize: "clamp(32px, 5vw, 48px)",
                fontWeight: 400,
                lineHeight: 1.05,
                letterSpacing: "-0.96px",
              }}
            >
              Core mechanism
            </h2>
          </div>

          {/* Service cards — sticky with higher zIndex, they cover the title */}
          <ul style={{ listStyle: "none" }}>
            {services.map((s, i) => (
              <ServiceCard key={s.id} service={s} index={i} isLast={i === services.length - 1} />
            ))}
          </ul>

          {/* Bottom separator */}
          <hr
            style={{
              border: "none",
              borderTop: "1px solid rgba(233,237,242,0.1)",
              margin: 0,
            }}
          />
        </div>
      </section>
    </>
  );
}
