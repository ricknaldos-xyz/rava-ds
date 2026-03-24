"use client";

const solutions = [
  {
    title: "Deposit USDC",
    description:
      "Deposit USDC into the vault. Your capital is pooled with other depositors. No lockup.",
    href: "#",
    icon: "/icons/how-it-works-1.svg",
  },
  {
    title: "Idle yield",
    description:
      "While waiting for sellers, your USDC earns 3 to 4% in tokenized treasuries.",
    href: "#",
    icon: "/icons/how-it-works-2.svg",
  },
  {
    title: "Buy at a discount",
    description:
      "Someone needs to sell their RWA tokens. The vault bids below NAV at a discount set by the risk oracle.",
    href: "#",
    icon: "/icons/how-it-works-3.svg",
  },
  {
    title: "Redeem at NAV",
    description:
      "The vault sends tokens back to the issuer and gets full NAV. The difference between what it paid and what it got back is your profit.",
    href: "#",
    icon: "/icons/how-it-works-4.svg",
  },
];

export default function SolutionsSection() {

  return (
    <section style={{ background: "lab(13.0536% -10.7839 -5.5266)", color: "#E9EDF2" }}>
      <div style={{ padding: "clamp(32px, 6vw, 48px) 20px 0 20px" }} className="md:!px-10">
        {/* Header row */}
        <div
          className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
          style={{ marginBottom: "40px" }}
        >
          <h2
            style={{
              fontSize: "clamp(32px, 5vw, 48px)",
              fontWeight: 400,
              lineHeight: 1.05,
              letterSpacing: "-0.96px",
            }}
          >
            How it works
          </h2>
          <p className="md:text-right" style={{ fontSize: "16px", color: "#9BA9B6", maxWidth: "320px", lineHeight: 1.6 }}>
            Deposit, wait, buy the dip, redeem at par.
          </p>
        </div>
        {/* Separator line */}
        <hr style={{ border: "none", borderTop: "1px solid rgba(233,237,242,0.1)", margin: 0 }} />
      </div>

      {/* Cards - full width grid */}
      <div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
      >
        {solutions.map((solution, i) => {
          return (
            <div
              key={i}
              className="hiw-card flex flex-col"
              style={{
                color: "#E9EDF2",
                border: "1px solid rgba(233,237,242,0.08)",
                borderRight: "1px solid rgba(233,237,242,0.08)",
                cursor: "default",
              }}
            >
              {/* Icon area - large, centered */}
              <div
                className="flex items-center justify-center"
                style={{
                  height: "clamp(140px, 38vw, 360px)",
                  padding: "clamp(16px, 3vw, 32px)",
                }}
              >
                <div className="hiw-icon" style={{ position: "relative" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={solution.icon}
                    alt={solution.title}
                    width={281}
                    height={281}
                    className="hiw-icon-base"
                    style={{ width: "100%", height: "100%", objectFit: "contain" }}
                  />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={solution.icon.replace(".svg", "-hover.svg")}
                    alt=""
                    width={281}
                    height={281}
                    className="hiw-icon-hover"
                    style={{
                      position: "absolute",
                      inset: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: "contain",
                      opacity: 0,
                    }}
                  />
                </div>
              </div>

              {/* Content area */}
              <div
                className="flex flex-col flex-1"
                style={{ padding: "0 clamp(16px, 3vw, 32px) clamp(16px, 3vw, 32px)" }}
              >
                {/* Number */}
                <span
                  className="font-mono hiw-number"
                  style={{
                    fontSize: "20px",
                    opacity: 0.3,
                    marginBottom: "16px",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                {/* Title */}
                <h3
                  style={{
                    fontSize: "clamp(20px, 4vw, 24px)",
                    fontWeight: 400,
                    lineHeight: 1.1,
                    marginBottom: "16px",
                  }}
                >
                  {solution.title}
                </h3>

                {/* Description - ALL UPPERCASE */}
                <p
                  className="hiw-desc"
                  style={{
                    fontSize: "16px",
                    fontWeight: 400,
                    lineHeight: 1.6,
                    color: "#9BA9B6",
                    opacity: 0.65,
                    marginBottom: "24px",
                    maxWidth: "100%",
                  }}
                >
                  {solution.description}
                </p>

              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
