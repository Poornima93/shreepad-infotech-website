"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navigation = [
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Solutions", href: "/solutions" },
  { label: "Insights", href: "/insights" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerHidden, setHeaderHidden] = useState(false);

  useEffect(() => {
    let previousScrollY = window.scrollY;
    let animationFrame = 0;

    function handleScroll() {
      if (animationFrame) return;
      animationFrame = window.requestAnimationFrame(() => {
        const currentScrollY = window.scrollY;
        const scrollDelta = currentScrollY - previousScrollY;

        if (menuOpen || currentScrollY <= 24 || scrollDelta < -4) {
          setHeaderHidden(false);
        } else if (scrollDelta > 6) {
          setHeaderHidden(true);
        }

        previousScrollY = currentScrollY;
        animationFrame = 0;
      });
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, [menuOpen]);

  return (
    <header className={headerHidden && !menuOpen ? "site-header site-header-hidden" : "site-header"}>
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="Shreepad Infotech home" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark">
            <Image src="/images/shreepad-mark.svg" alt="" width={38} height={38} priority />
          </span>
          <span className="brand-name">
            <span>Shreepad</span>
            <span>Infotech</span>
          </span>
        </Link>

        <nav className={menuOpen ? "main-nav nav-open" : "main-nav"} aria-label="Main navigation">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <Link className="header-cta" href="/contact">
            Contact us <ArrowUpRight size={15} />
          </Link>
          <button
            className="mobile-menu-toggle"
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}
