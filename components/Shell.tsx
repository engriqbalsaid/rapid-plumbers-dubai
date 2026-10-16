import { Phone, MessageCircle } from "lucide-react";
import { Header } from "./Header";
import { Footer } from "./Sections";
import { SITE } from "@/lib/site";

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
      <a
        href={SITE.whatsapp}
        data-track="floating_whatsapp"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="fixed bottom-20 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg ring-4 ring-white/70 transition hover:scale-105 hover:bg-[#1ebe5a] md:bottom-6 md:right-6"
      >
        <MessageCircle size={28} fill="currentColor" strokeWidth={1.5} />
      </a>
      <div className="h-16 md:hidden" />
      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t border-black/10 bg-white md:hidden">
        <a href={SITE.phoneHref} className="flex items-center justify-center gap-2 py-4 text-sm font-semibold text-brand"><Phone size={18} /> Call Now</a>
        <a href={SITE.whatsapp} data-track="mobile_bar_whatsapp" className="flex items-center justify-center gap-2 bg-brand py-4 text-sm font-semibold text-white"><MessageCircle size={18} /> WhatsApp</a>
      </div>
    </>
  );
}
