"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { nav } from "@/content/site";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const overHero = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (pathname.startsWith("/admin")) return null;

  const solid = !overHero || scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 ${open ? "" : "transition-colors duration-300"} ${
        solid ? "bg-near-black text-ivory" : "bg-transparent text-ivory"
      }`}
    >
      <div className="site-wrap-wide flex h-[4.5rem] items-center justify-between">
        <Logo inverted />
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`font-display text-[0.72rem] tracking-[0.2em] uppercase transition-colors hover:text-bronze ${
                pathname.startsWith(item.href) ? "text-ivory" : "text-stone"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/contact" className="btn btn-ghost" onClick={() => setOpen(false)}>
            Contact
          </Link>
        </nav>
        <button
          type="button"
          className="relative z-10 shrink-0 md:hidden font-display text-[0.72rem] tracking-[0.2em] uppercase"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open &&
        createPortal(
          <nav
            id="mobile-nav"
            className="fixed inset-x-0 top-[4.5rem] bottom-0 z-[80] overflow-y-auto border-t border-white/10 bg-near-black px-6 py-8 text-ivory md:hidden"
            aria-label="Mobile"
          >
            <div className="flex flex-col gap-5">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="font-display text-sm tracking-[0.18em] uppercase text-ivory"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/archive"
                onClick={() => setOpen(false)}
                className="font-display text-sm tracking-[0.18em] uppercase text-stone"
              >
                Archive
              </Link>
              <Link href="/contact" onClick={() => setOpen(false)} className="btn btn-ghost w-fit">
                Contact
              </Link>
            </div>
          </nav>,
          document.body,
        )}
    </header>
  );
}
