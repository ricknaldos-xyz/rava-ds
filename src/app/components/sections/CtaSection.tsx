export default function CtaSection() {
  return (
    <section
      style={{
        background: "#26E994",
        color: "#0A1114",
        padding: "clamp(60px, 10vw, 120px) 20px",
        textAlign: "center",
      }}
    >
      <h2
        style={{
          fontSize: "clamp(40px, 5.5vw, 80px)",
          fontWeight: 400,
          lineHeight: 1.05,
          letterSpacing: "clamp(-0.5px, -0.1vw, -1.5px)",
          marginBottom: "16px",
          maxWidth: "720px",
          marginLeft: "auto",
          marginRight: "auto",
        }}
      >
        Earn yield from
        <br />
        RWA liquidations
      </h2>

      <p
        style={{
          fontSize: "16px",
          lineHeight: 1.6,
          color: "rgba(10,17,20,0.5)",
          maxWidth: "420px",
          margin: "0 auto 40px",
        }}
      >
        Deposit USDC. Earn yield while you wait. Keep the spread when someone
        sells.
      </p>

      <div className="flex flex-col items-center justify-center gap-[12px] sm:flex-row">
        <a href="/vaults" className="btn btn-filled-dark w-full sm:w-auto">
          Launch App
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>
        <a href="/docs" className="btn btn-outline-dark w-full sm:w-auto">
          Read Documentation
        </a>
      </div>
    </section>
  );
}
