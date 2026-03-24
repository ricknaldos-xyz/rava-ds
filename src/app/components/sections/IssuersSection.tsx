"use client";

const features = [
  {
    id: "01",
    title: "Pricing oracle",
    description:
      "We map your token to a proxy basket and run CVaR. Your holders see a live, auditable discount. Not a black box.",
    icon: "/icons/market-1.svg",
  },
  {
    id: "02",
    title: "Vault infrastructure",
    description:
      "Smart contracts, sell API, receipt tokens, onchain execution. Your holders sell through our app or you integrate the API.",
    icon: "/icons/market-2.svg",
  },
  {
    id: "03",
    title: "First loss vault",
    description:
      "Put up first loss capital. That attracts LP deposits on top. More capital in the vault means deeper liquidity for your holders.",
    icon: "/icons/market-3.svg",
  },
];

export default function IssuersSection() {
  return (
    <section style={{ background: "lab(13.0536% -10.7839 -5.5266)", color: "#E9EDF2" }}>
      <div style={{ padding: "clamp(60px, 12vw, 148px) 20px 0 20px" }} className="md:!px-10">
        {/* Header row */}
        <div
          className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
          style={{ marginBottom: "40px" }}
        >
          <div style={{ maxWidth: "640px" }}>
            <span
              className="uppercase font-mono"
              style={{
                fontSize: "10px",
                letterSpacing: "0.15em",
                color: "rgba(155,169,182,0.35)",
                display: "block",
                marginBottom: "16px",
              }}
            >
              For issuers
            </span>
            <h2
              style={{
                fontSize: "clamp(32px, 5vw, 48px)",
                fontWeight: 400,
                lineHeight: 1.05,
                letterSpacing: "-0.96px",
              }}
            >
              Market making for your token
            </h2>
          </div>
          <p
            className="md:text-right"
            style={{
              fontSize: "16px",
              color: "#9BA9B6",
              maxWidth: "320px",
              lineHeight: 1.6,
            }}
          >
            Your token has no secondary market. Your holders are stuck in
            redemption queues. RAVA builds the liquidity infrastructure so
            they can exit at a transparent, risk‑priced discount.
          </p>
        </div>

        {/* Separator */}
        <hr
          style={{
            border: "none",
            borderTop: "1px solid rgba(233,237,242,0.1)",
            margin: 0,
          }}
        />
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <div
            key={feature.id}
            className="flex flex-col"
            style={{
              color: "#E9EDF2",
              border: "1px solid rgba(233,237,242,0.08)",
              padding: "clamp(24px, 4vw, 40px)",
              cursor: "default",
            }}
          >
            {/* Icon — 64px, left aligned */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={feature.icon}
              alt={feature.title}
              width={64}
              height={64}
              style={{ width: 64, height: 64, objectFit: "contain", marginBottom: "24px" }}
            />

            <h3
              style={{
                fontSize: "24px",
                fontWeight: 400,
                lineHeight: 1.1,
                marginBottom: "16px",
              }}
            >
              {feature.title}
            </h3>

            <p
              style={{
                fontSize: "16px",
                fontWeight: 400,
                lineHeight: 1.6,
                color: "#9BA9B6",
                opacity: 0.65,
                maxWidth: "300px",
              }}
            >
              {feature.description}
            </p>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div style={{ padding: "48px 20px clamp(60px, 8vw, 100px)" }} className="md:!px-10">
        <a
          href="mailto:general@rava.money"
          className="btn btn-outline-light"
        >
          Get in touch
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>
      </div>
    </section>
  );
}
