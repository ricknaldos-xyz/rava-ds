const vaults = [
  {
    id: "V/001",
    title: "Asset Manager Vaults",
    description:
      "The manager puts up first loss capital. LPs deposit on top. Tighter discount because the manager is on the hook first. Single asset per vault.",
    stats: [
      { label: "Risk tier", value: "CVaR 90-95" },
      { label: "First loss", value: "Asset manager capital" },
      { label: "Coverage", value: "Single asset" },
    ],
  },
  {
    id: "V/002",
    title: "Main Vault",
    description:
      "LP capital only. No first loss buffer. Widest discount to compensate. Covers every listed asset.",
    stats: [
      { label: "Risk tier", value: "CVaR 97.5" },
      { label: "First loss", value: "None" },
      { label: "Coverage", value: "All listed assets" },
    ],
  },
];

export default function VaultTypesSection() {
  return (
    <section style={{ background: "lab(13.0536% -10.7839 -5.5266)", color: "#E9EDF2" }}>
      <div
        style={{
          maxWidth: "100%",
          margin: "0",
          padding: "clamp(60px, 8vw, 100px) 0 0 0",
        }}
      >
        {/* Header row */}
        <div
          className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
          style={{ marginBottom: "40px", padding: "0 clamp(20px, 4vw, 40px)" }}
        >
          <h2
            style={{
              fontSize: "clamp(32px, 5vw, 48px)",
              fontWeight: 400,
              lineHeight: 1.05,
              letterSpacing: "-0.96px",
            }}
          >
            Two vault types
          </h2>
          <p
            className="md:text-right"
            style={{
              fontSize: "16px",
              color: "#9BA9B6",
              maxWidth: "320px",
              lineHeight: 1.6,
            }}
          >
            Asset manager vaults have first loss protection and tighter
            pricing. The main vault has no first loss and bids wider.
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
      <div className="grid grid-cols-1 md:grid-cols-2">
        {vaults.map((vault, i) => (
          <div
            key={i}
            style={{
              color: "#E9EDF2",
              borderBottom: "1px solid rgba(233,237,242,0.08)",
              borderRight: "1px solid rgba(233,237,242,0.08)",
              padding: "clamp(24px, 4vw, 48px)",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {/* Title */}
            <h3
              style={{
                fontSize: "clamp(20px, 3vw, 28px)",
                fontWeight: 400,
                lineHeight: 1.15,
                marginBottom: "14px",
              }}
            >
              {vault.title}
            </h3>

            {/* Description */}
            <p
              style={{
                fontSize: "16px",
                lineHeight: 1.6,
                color: "#9BA9B6",
                opacity: 0.65,
                marginBottom: "auto",
                paddingBottom: "clamp(20px, 3vw, 36px)",
                maxWidth: "420px",
              }}
            >
              {vault.description}
            </p>

            {/* Stats */}
            <div>
              {vault.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex justify-between"
                  style={{
                    padding: "12px 0",
                    borderTop: "1px solid rgba(233,237,242,0.06)",
                    fontSize: "16px",
                  }}
                >
                  <span style={{ color: "rgba(155,169,182,0.4)" }}>
                    {stat.label}
                  </span>
                  <span
                    className="font-mono"
                    style={{ color: "#26E994", opacity: 0.65 }}
                  >
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
