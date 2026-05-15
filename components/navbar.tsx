"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";

import { companyInfo, navLinks } from "@/lib/site-data";

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 18);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 py-4 transition duration-300">
      <div className="shell">
        <div
          className={`rounded-full border px-4 py-3 transition duration-300 ${
            isScrolled
              ? "border-white/75 bg-white/88 shadow-soft backdrop-blur-xl"
              : "border-white/55 bg-white/68 shadow-soft backdrop-blur-md"
          }`}
        >
          <div className="flex items-center justify-between gap-4">
            <Link href="/" className="min-w-0">
              <span className="block truncate text-sm font-semibold uppercase tracking-[0.22em] text-teal-700">
                Tampa Bay, Florida
              </span>
              <span className="mt-1 block text-base font-semibold text-ink sm:text-lg">{companyInfo.name}</span>
            </Link>

            <nav className="hidden items-center gap-2 lg:flex" aria-label="Main navigation">
              {navLinks.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition duration-300 ${
                      active ? "bg-teal-50 text-teal-700" : "text-slate hover:bg-white hover:text-ink"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="hidden lg:block">
              <a href={companyInfo.phoneHref} className="button-primary">
                Call {companyInfo.phoneDisplay}
              </a>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen((current) => !current)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-sand bg-white text-ink transition hover:border-teal-300 hover:bg-teal-50 lg:hidden"
              aria-expanded={isOpen}
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>

          {isOpen ? (
            <div className="mt-4 rounded-[26px] border border-white/80 bg-white/92 p-4 shadow-soft lg:hidden">
              <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
                {navLinks.map((link) => {
                  const active = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={`rounded-2xl px-4 py-3 text-sm font-medium transition ${
                        active ? "bg-teal-50 text-teal-700" : "text-ink hover:bg-sky-50"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>
              <div className="mt-4 border-t border-sand pt-4">
                <a
                  href={companyInfo.phoneHref}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-ink transition hover:text-teal-700"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {companyInfo.phoneDisplay}
                </a>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
