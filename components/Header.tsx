"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { Logo } from "./Logo";
import { SITE } from "@/lib/site";

const links = [
  ["Home", "/"],
  ["Services", "/services"],
  ["Areas", "/areas"],
  ["About Us", "/about"],
  ["FAQ", "/faq"],
  ["Contact", "/contact"],
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const active = (h: string) => (h === "/" ? path === "/" : path.startsWith(h));
  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-[#fdfbf7]/90 backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5">
        <Link href="/" aria-label="Rapid Plumbers Dubai home"><Logo /></Link>
        <nav className="hidden items-center gap-8 lg:flex">
          {links.map(([l, h]) => (
            <Link key={h} href={h}
              className={`border-b-2 py-1 text-sm font-medium ${active(h) ? "border-brand text-brand" : "border-transparent text-ink/70 hover:text-brand"}`}>
              {l}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <a href={SITE.phoneHref} className="hidden items-center gap-2 text-sm font-semibold text-ink md:flex">
            <Phone size={16} className="text-accent" /> {SITE.phone}
          </a>
          <a href={SITE.whatsapp} className="rounded-md bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark">
            Book Now
          </a>
          <button className="lg:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-black/5 bg-[#fdfbf7] px-5 pb-4 lg:hidden">
          {links.map(([l, h]) => (
            <Link key={h} href={h} onClick={() => setOpen(false)} className="block py-3 text-sm font-medium text-ink/80">{l}</Link>
          ))}
        </nav>
      )}
    </header>
  );
}
