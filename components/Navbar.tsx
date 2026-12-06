"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { CONFIG, NAV_LINKS } from "@/lib/config";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass shadow-lg" : "bg-transparent"
      }`}>
        <div className="container-max flex items-center justify-between px-4 py-3">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent to-accent-dark flex items-center justify-center font-black text-white text-lg group-hover:scale-110 transition-transform">
              MD
            </div>
            <div>
              <div className="font-bold text-slate-900 text-lg leading-none">MustDone Auto</div>
              <div className="text-[10px] text-slate-500 leading-none mt-0.5">China Car Export</div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm text-slate-600 hover:text-accent-light transition-colors rounded-lg hover:bg-slate-100"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={`https://wa.me/${CONFIG.whatsappRaw}`}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 btn-accent px-5 py-2 rounded-lg text-white font-semibold text-sm"
            >
              WhatsApp Us
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-slate-900"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden glass border-t border-border">
            <div className="container-max px-4 py-4 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 text-slate-600 hover:text-accent-light hover:bg-slate-100 rounded-lg transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={`https://wa.me/${CONFIG.whatsappRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent px-4 py-3 rounded-lg text-white font-semibold text-center mt-2"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        )}
      </nav>
      <div className="h-[64px]" />
    </>
  );
}
