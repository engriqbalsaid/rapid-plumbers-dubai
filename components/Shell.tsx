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
      <div className="h-16 md:hidden" />
      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t border-black/10 bg-white md:hidden">
        <a href={SITE.phoneHref} className="flex items-center justify-center gap-2 py-4 text-sm font-semibold text-brand"><Phone size={18} /> Call Now</a>
        <a href={SITE.whatsapp} className="flex items-center justify-center gap-2 bg-brand py-4 text-sm font-semibold text-white"><MessageCircle size={18} /> WhatsApp</a>
      </div>
    </>
  );
}
