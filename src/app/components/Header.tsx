"use client";

import { useState, useEffect, useRef, useCallback } from "react";

const navLinks = [
  { label: "Vaults", href: "/vaults" },
  { label: "Documentation", href: "/docs" },
  { label: "Ravariant Labs", href: "#" },
  { label: "GitHub", href: "#" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);

  const close = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY < 80) {
        setVisible(true);
      } else if (currentY < lastScrollY.current) {
        setVisible(true);
      } else {
        setVisible(false);
      }
      lastScrollY.current = currentY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll + Escape key
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") close();
      };
      window.addEventListener("keydown", onKey);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", onKey);
      };
    } else {
      document.body.style.overflow = "";
    }
  }, [menuOpen, close]);

  return (
    <>
      {/* Header bar */}
      <header
        className="fixed top-0 left-0 right-0"
        style={{
          height: "80px",
          background: "transparent",
          pointerEvents: "none",
          transform: visible || menuOpen ? "translateY(0)" : "translateY(-100%)",
          transition: "transform 0.35s cubic-bezier(0.215, 0.61, 0.355, 1)",
          zIndex: 100,
        }}
      >
        <div
          className="flex items-center justify-between h-full md:!px-10"
          style={{ padding: "0 20px", pointerEvents: "auto" }}
        >
          {/* Logo */}
          <a
            href="/"
            aria-label="Home Page"
            onClick={menuOpen ? close : undefined}
            style={{ position: "relative", zIndex: 101 }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brandkit/logos/svg/rava-white.svg" alt="Rava" style={{ height: "24px" }} />
          </a>

          {/* Menu / Close button */}
          <button
            className="flex items-center gap-[8px] cursor-pointer transition-opacity hover:opacity-80"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            style={{
              position: "relative",
              zIndex: 101,
              background: "#26E994",
              color: "#0A1114",
              border: "none",
              borderRadius: "9999px",
              height: "48px",
              padding: "0 24px",
              fontWeight: 500,
              fontFamily: "inherit",
            }}
          >
            <span className="flex flex-col gap-[4px] w-[14px]">
              <span
                className="block h-[1.5px] bg-current origin-center"
                style={{
                  transition: "transform 0.3s cubic-bezier(0.215, 0.61, 0.355, 1)",
                  transform: menuOpen ? "translateY(2.75px) rotate(45deg)" : "none",
                }}
              />
              <span
                className="block h-[1.5px] bg-current origin-center"
                style={{
                  transition: "transform 0.3s cubic-bezier(0.215, 0.61, 0.355, 1)",
                  transform: menuOpen ? "translateY(-2.75px) rotate(-45deg)" : "none",
                }}
              />
            </span>
            <span style={{ fontSize: "14px", letterSpacing: "0.02em" }}>
              {menuOpen ? "Close" : "Menu"}
            </span>
          </button>
        </div>
      </header>

      {/* Full-screen menu overlay */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className="fixed inset-0"
        style={{
          background: "lab(13.0536% -10.7839 -5.5266)",
          zIndex: 99,
          opacity: menuOpen ? 1 : 0,
          visibility: menuOpen ? "visible" : "hidden",
          transition: "opacity 0.4s cubic-bezier(0.215, 0.61, 0.355, 1), visibility 0.4s",
        }}
      >
        {/* Nav content */}
        <nav
          className="h-full flex flex-col justify-between md:!px-10"
          style={{ padding: "80px 20px 32px" }}
        >
          {/* Links */}
          <ul style={{ paddingTop: "clamp(16px, 4vw, 100px)" }}>
            {navLinks.map((item, i) => (
              <li
                key={item.label}
                style={{
                  borderTop: i === 0 ? "1px solid rgba(233,237,242,0.08)" : "none",
                  borderBottom: "1px solid rgba(233,237,242,0.08)",
                  transform: menuOpen ? "translateY(0)" : "translateY(20px)",
                  opacity: menuOpen ? 1 : 0,
                  transition: `opacity 0.4s cubic-bezier(0.215, 0.61, 0.355, 1) ${i * 0.06}s, transform 0.4s cubic-bezier(0.215, 0.61, 0.355, 1) ${i * 0.06}s`,
                }}
              >
                <a
                  href={item.href}
                  onClick={close}
                  className="nav-menu-link block"
                  style={{
                    color: "#E9EDF2",
                    fontSize: "clamp(24px, 5vw, 48px)",
                    fontWeight: 400,
                    lineHeight: 1,
                    letterSpacing: "-0.5px",
                    padding: "clamp(16px, 3vw, 32px) 0",
                    transition: "color 0.25s ease",
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Bottom: CTA + contact */}
          <div
            className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
            style={{
              paddingTop: "40px",
              opacity: menuOpen ? 1 : 0,
              transition: `opacity 0.4s cubic-bezier(0.215, 0.61, 0.355, 1) ${navLinks.length * 0.06}s`,
            }}
          >
            <a
              href="/app"
              onClick={close}
              style={{
                background: "#26E994",
                color: "#0A1114",
                borderRadius: "9999px",
                height: "56px",
                padding: "0 36px",
                fontSize: "16px",
                fontWeight: 500,
                display: "inline-flex",
                alignItems: "center",
                textDecoration: "none",
                width: "fit-content",
                fontFamily: "inherit",
              }}
            >
              Launch App
            </a>
            <p
              style={{
                fontSize: "14px",
                color: "#9BA9B6",
                opacity: 0.5,
              }}
            >
              general@rava.money
            </p>
          </div>
        </nav>
      </div>
    </>
  );
}
