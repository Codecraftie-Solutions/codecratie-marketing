"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navigation } from "@/lib/data/content";
import { Logo } from "@/components/brand/Logo";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { site } from "@/lib/constants/site";
import { Roll } from "@/components/motion/Roll";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // The colour band just under the header, so the header can take its colours.
  const [band, setBand] = useState<"" | "dark" | "sage">("");

  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);
      const under = document.elementFromPoint(window.innerWidth / 2, 78);
      const tone = under?.closest(".tone-dark, .tone-sage");
      setBand(tone ? (tone.classList.contains("tone-dark") ? "dark" : "sage") : "");
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  const path = usePathname();

  // Close the menu after navigating, and with Escape.
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.documentElement.classList.add("menu-open");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("menu-open");
    };
  }, [open]);

  return (
    <header className={["site-header", scrolled && "scrolled", band && !open && `head-${band}`].filter(Boolean).join(" ")}>
      <div className="wrap bar">
        <Link href="/" aria-label="Code-Craftie Solutions, home">
          <Logo />
        </Link>
        <nav aria-label="Main" className="nav">
          <ul>
            {navigation.map((n) => (
              <li key={n.href}>
                <Link href={n.href} aria-current={path === n.href ? "page" : undefined}>
                  <Roll>{n.label}</Roll>
                </Link>
              </li>
            ))}
            <li>
              <Link className="nav-cta" href="/start">
                <Roll>Start a project</Roll>
                <span className="nav-cta-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </li>
          </ul>
        </nav>
        <div className="bar-end">
          <ThemeToggle />
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      <nav id="mobile-menu" aria-label="Menu" className="mobile-menu" hidden={!open}>
        <ul className="wrap">
          {navigation.map((n) => (
            <li key={n.href}>
              <Link href={n.href}>{n.label}</Link>
            </li>
          ))}
          <li>
            <Link className="btn btn-primary" href="/start">
              Start a project
            </Link>
          </li>
          <li>
            <a className="btn btn-secondary" href={site.whatsapp.url} rel="noopener">
              Chat on WhatsApp
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
