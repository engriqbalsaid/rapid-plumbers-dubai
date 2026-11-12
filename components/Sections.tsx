import {
  BadgeCheck, CheckCircle2, ChevronLeft, ChevronRight, Clock, Droplets, Flame, Phone, ShieldCheck,
  Star, Users, Wrench, Waves, Bath, CalendarCheck, MapPin, Mail, Smile, Tag,
} from "lucide-react";
import { Photo } from "./Photo";
import { IMG } from "@/lib/images";
import { Logo } from "./Logo";
import { SITE } from "@/lib/site";
import { SERVICES } from "@/lib/data";
import { ServiceIcon } from "./ServiceIcon";
import Link from "next/link";

const btn = "inline-flex items-center justify-center rounded-md px-6 py-3 text-sm font-semibold transition";
const primary = `${btn} bg-brand text-white hover:bg-brand-dark`;
const outline = `${btn} border border-black/10 bg-white text-ink hover:border-brand`;
const wrap = "mx-auto max-w-7xl px-5";
const Script = ({ children }: { children: React.ReactNode }) => (
  <em className="font-script text-[1.15em] font-bold not-italic text-accent">{children}</em>
);
const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <p className="text-xs font-semibold tracking-wide text-accent">{children}</p>
);

export function Hero() {
  const stats = [
    [Users, "5,000+", "Happy Customers"],
    [Star, "4.9", "Avg. Rating"],
    [Clock, "24/7", "Emergency Support"],
    [ShieldCheck, "100%", "Satisfaction"],
  ] as const;
  return (
    <section id="home" className={`${wrap} grid items-center gap-10 py-10 lg:grid-cols-2 lg:py-14`}>
      <div>
        <span className="inline-block rounded-full bg-sand px-4 py-1.5 text-xs font-semibold text-brand">
          Fast. Reliable. Affordable.
        </span>
        <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl">
          24 Hour Plumbers <br /> in Dubai
        </h1>
        <p className="mt-6 max-w-md text-lg text-ink/70">
          Plumbing help you can count on: licensed plumbers across Dubai, at your door fast —
          <span className="font-semibold text-brand"> day or night, 24/7</span>.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={SITE.whatsapp} className={primary}>Book a Plumber</a>
          <Link href="/services" className={outline}>Explore Services</Link>
        </div>
        <dl className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {stats.map(([Icon, v, l]) => (
            <div key={l} className="sm:border-l sm:border-black/10 sm:pl-5 first:border-0 first:pl-0">
              <Icon size={20} className="text-accent" />
              <dt className="mt-2 text-xl font-bold text-ink">{v}</dt>
              <dd className="text-xs text-ink/60">{l}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-8 flex items-center gap-3">
          <div className="flex -space-x-2">
            {["#0b4d43", "#1aa38a", "#073a33", "#6b7f7a"].map((c) => (
              <span key={c} className="h-8 w-8 rounded-full border-2 border-white" style={{ background: c }} />
            ))}
          </div>
          <div className="text-xs text-ink/60">
            Trusted by homes across Dubai
            <div className="flex items-center gap-1 text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
              <span className="ml-1 text-ink/60">(300+ Reviews)</span>
            </div>
          </div>
        </div>
      </div>
      <div className="relative">
        <Photo src={IMG.hero.src} alt={IMG.hero.alt} priority className="aspect-[4/5] w-full rounded-[28px] rounded-tr-[56px] shadow-xl lg:ml-auto lg:max-w-[520px]" />
        <div className="absolute bottom-6 left-0 flex items-center gap-3 rounded-xl bg-white px-5 py-4 shadow-lg sm:-left-6">
          <ShieldCheck className="text-accent" size={32} />
          <div className="text-sm font-bold leading-tight">Licensed<br /><span className="font-medium text-ink/60">& Insured</span></div>
        </div>
      </div>
    </section>
  );
}

const services = SERVICES.slice(0, 5);

export function Services() {
  return (
    <section id="services" className="bg-[#fbf9f4] py-14">
      <div className={wrap}>
        <div className="text-center">
          <Eyebrow>What We Do</Eyebrow>
          <h2 className="mt-2 text-3xl font-bold text-ink">Expert Plumbing, <Script>All in One</Script> Place</h2>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {services.map((sv) => (
            <Link key={sv.slug} href={`/services/${sv.slug}`} className="rounded-xl border border-black/5 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <ServiceIcon name={sv.icon} className="mx-auto text-brand" size={44} />
              <h3 className="mt-4 font-semibold text-ink">{sv.name}</h3>
              <p className="mt-2 text-sm text-ink/60">{sv.short}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About() {
  const pts = ["Background-Checked Professionals", "Upfront Pricing, No Hidden Fees", "On-Time Service, Every Time", "Your Satisfaction, Our Priority"];
  return (
    <section id="about" className={`${wrap} grid items-center gap-12 py-14 lg:grid-cols-2`}>
      <Photo src={IMG.about.src} alt={IMG.about.alt} className="aspect-[4/4.2] w-full rounded-2xl shadow-lg" />
      <div>
        <Eyebrow>ABOUT RAPID PLUMBERS</Eyebrow>
        <h2 className="mt-3 text-4xl font-extrabold leading-tight text-ink">We Make Home Care Simple & Stress-Free</h2>
        <p className="mt-5 text-ink/65">
          At Rapid Plumbers Dubai, we connect villas, apartments and offices with skilled plumbers who get the
          job done right — on time and with care.
        </p>
        <ul className="mt-6 space-y-3">
          {pts.map((p) => (
            <li key={p} className="flex items-center gap-3 text-sm font-medium text-ink/80">
              <CheckCircle2 size={18} className="text-accent" /> {p}
            </li>
          ))}
        </ul>
        <Link href="/about" className={`${primary} mt-8`}>Learn More About Us</Link>
      </div>
    </section>
  );
}

export function How() {
  const steps = [
    [CalendarCheck, "Book Online", "Call, WhatsApp or book online."],
    [Users, "We Arrive", "Our expert comes to your door."],
    [Wrench, "Get It Done", "We fix it quickly and professionally."],
    [Smile, "You Relax", "Enjoy peace of mind & great results."],
  ] as const;
  return (
    <section id="how" className="bg-brand-deep pb-0 pt-20 text-white" style={{ borderRadius: "50% 50% 0 0 / 40px 40px 0 0" }}>
      <div className={wrap}>
        <div className="text-center">
          <p className="text-xs font-semibold tracking-wide text-accent">HOW IT WORKS</p>
          <h2 className="mt-2 text-3xl font-bold">Simple Process, <span className="font-script text-[1.15em] text-accent">Great Results</span></h2>
        </div>
        <div className="relative mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="absolute left-[12%] right-[12%] top-10 hidden border-t border-white/20 lg:block" />
          {steps.map(([Icon, t, d], i) => (
            <div key={t} className="relative text-center">
              <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#f4efe3] text-brand">
                <Icon size={30} strokeWidth={1.5} />
                <span className="absolute -left-1 bottom-0 flex h-6 w-6 items-center justify-center rounded-full bg-brand-deep text-xs font-bold text-white ring-2 ring-white/30">{i + 1}</span>
              </div>
              <h3 className="mt-4 font-semibold">{t}</h3>
              <p className="mt-1 text-sm text-white/65">{d}</p>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-col items-center justify-between gap-4 rounded-t-xl bg-sand px-6 py-5 text-ink sm:flex-row">
          <p className="font-bold">Limited Time Offer!</p>
          <p className="text-sm font-medium">Get 15% OFF on your first service</p>
          <a href={SITE.whatsapp} className={`${primary} !py-2.5`}>Claim Offer Now</a>
        </div>
      </div>
    </section>
  );
}

const reviews = [
  ["Rapid saved my day! The plumber was on time, polite and fixed the leak in no time.", "Jessica M.", "Dubai Marina"],
  ["Amazing service! Found and fixed a hidden leak behind my wall with zero mess.", "David R.", "Downtown Dubai"],
  ["Very professional and friendly team. Highly recommended!", "Sarah L.", "JVC"],
];

export function Reviews() {
  return (
    <section id="reviews" className="py-14">
      <div className={wrap}>
        <div className="text-center">
          <Eyebrow>What Our Customers Say</Eyebrow>
          <h2 className="mt-2 text-3xl font-bold text-ink">Real People. Real Experiences.</h2>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {reviews.map(([q, n, l]) => (
            <figure key={n} className="rounded-xl border border-black/5 bg-white p-6 shadow-sm">
              <div className="flex text-amber-400">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={14} fill="currentColor" />)}</div>
              <blockquote className="mt-3 text-sm text-ink/70">“{q}”</blockquote>
              <figcaption className="mt-5 text-sm font-bold text-ink">— {n}<div className="text-xs font-normal text-ink/50">{l}</div></figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-6 flex justify-center gap-2 text-ink/50" aria-hidden>
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-sand"><ChevronLeft size={14} /></span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand text-white"><ChevronRight size={14} /></span>
        </div>
      </div>
    </section>
  );
}

export function Popular() {
  const items = [
    ["tap-mixer-repair-installation", "Tap & Mixer Repair", "Repair & Installation", "tap-mixer-repair-installation"],
    ["leakage-repair", "Leakage Repair", "Dry, Sealed & Safe", "leakage-repair"],
    ["water-heater-service", "Water Heater Service", "Fast & Safe", "water-heater-service"],
    ["drain-blockage-removal", "Drain Blockage Removal", "Clear & Flowing", "drain-blockage-removal"],
  ];
  return (
    <section className={`${wrap} pb-14`}>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-sm font-medium text-ink/70">Our Popular Services</p>
          <h2 className="mt-1 text-3xl font-bold text-ink">Solutions for <Script>Every Home</Script> Need</h2>
        </div>
        <Link href="/services" className="hidden rounded-md border border-brand px-4 py-2 text-xs font-semibold text-brand sm:block">View All Services</Link>
      </div>
      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {items.map(([img, t, s, slug]) => (
          <Link key={img} href={`/services/${slug}`} className="relative block aspect-[4/3.4] overflow-hidden rounded-xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={SERVICES.find((x) => x.slug === slug)?.image} alt={SERVICES.find((x) => x.slug === slug)?.imageAlt ?? t} width={301} height={250} loading="lazy" className="h-full w-full object-cover" />
            <div className="absolute inset-x-3 bottom-3 rounded-lg bg-white/90 px-3 py-2 backdrop-blur">
              <p className="text-sm font-bold text-ink">{t}</p>
              <p className="text-xs text-ink/60">{s}</p>
            </div>
          </Link>
        ))}
      </div>
      <p className="mt-6 text-sm text-ink/70">
        Need a new geyser? See our <Link href="/services/water-heater-installation" className="font-medium text-brand hover:underline">water heater installation and replacement</Link> service.
      </p>
    </section>
  );
}

export function Promise() {
  const items = [[BadgeCheck, "Verified Experts"], [ShieldCheck, "Quality Service"], [Tag, "Affordable Pricing"]] as const;
  return (
    <section className="bg-brand py-8 text-white">
      <div className={`${wrap} flex flex-col items-center gap-6 md:flex-row md:justify-between`}>
        <div className="flex items-center gap-4">
          <ShieldCheck size={36} strokeWidth={1.4} />
          <div>
            <h3 className="font-bold">Your Home, Our Responsibility</h3>
            <p className="text-sm text-white/70">We treat your home like our own — with care, respect and quality service.</p>
          </div>
        </div>
        <div className="flex gap-8">
          {items.map(([Icon, t]) => (
            <div key={t} className="flex flex-col items-center gap-2 text-center text-xs text-white/80">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30"><Icon size={18} /></span>{t}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CTA() {
  return (
    <section id="contact" className={`${wrap} pb-14`}>
      <div className="relative overflow-hidden rounded-2xl bg-sand px-8 py-12 md:px-14">
        <p className="text-xs font-semibold text-ink/70">Need Help Now?</p>
        <h2 className="mt-2 text-3xl font-bold text-ink">We’re Just a Call Away</h2>
        <a href={SITE.phoneHref} className="mt-4 flex items-center gap-2 text-lg font-bold text-brand"><Phone size={18} /> {SITE.phone}</a>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={SITE.whatsapp} className={primary}>Book a Plumber</a>
          <a href={SITE.phoneHref} className={outline}>Call Now</a>
        </div>
        <Photo src={IMG.cta.src} alt={IMG.cta.alt} className="absolute bottom-0 right-6 hidden h-full w-64 rounded-t-3xl md:block" />
      </div>
    </section>
  );
}

export function Footer() {
  const col = "space-y-2 text-sm text-white/70";
  return (
    <footer className="bg-[#1b2422] text-white">
      <div className={`${wrap} grid gap-10 py-14 md:grid-cols-4`}>
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm text-white/60">Your trusted plumbing partner in Dubai. We make your home safe, dry and stress-free. Operated by <a href={SITE.operatorUrl} target="_blank" rel="noopener" className="underline hover:text-white">{SITE.operator}</a>.</p>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-bold">Quick Links</h3>
          <ul className={col}>{["Home|/", "Services|/services", "Areas We Serve|/areas", "About Us|/about", "FAQ|/faq", "Contact|/contact"].map((x) => { const [l, h] = x.split("|"); return <li key={h}><Link href={h} className="hover:text-white">{l}</Link></li>; })}</ul>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-bold">Services</h3>
          <ul className={col}>{SERVICES.slice(0, 6).map((sv) => <li key={sv.slug}><Link href={`/services/${sv.slug}`} className="hover:text-white">{sv.name}</Link></li>)}</ul>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-bold">Contact Us</h3>
          <ul className={col}>
            <li className="flex gap-2"><Phone size={15} className="mt-0.5" /> {SITE.phone}</li>
            <li className="flex gap-2"><Mail size={15} className="mt-0.5" /> {SITE.email}</li>
            <li className="flex gap-2"><MapPin size={15} className="mt-0.5" /> {SITE.address}</li>
            <li className="flex gap-2"><Clock size={15} className="mt-0.5" /> {SITE.hours}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-xs text-white/50">
        <div className={`${wrap} flex flex-col items-center justify-between gap-3 md:flex-row`}>
          <p>© 2026 Rapid Plumbers Dubai. Operated by <a href={SITE.operatorUrl} target="_blank" rel="noopener" className="underline hover:text-white">{SITE.operator}</a>. All rights reserved.</p>
          <nav aria-label="Legal" className="flex flex-wrap justify-center gap-x-5 gap-y-1">
            <Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms-of-service" className="hover:text-white">Terms of Service</Link>
            <Link href="/cookie-policy" className="hover:text-white">Cookie Policy</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
