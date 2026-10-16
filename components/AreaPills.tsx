import Link from "next/link";
import { MapPin } from "lucide-react";
import { AREAS } from "@/lib/data";

// Pill buttons linking to each area page. Pass `exclude` to leave out the current area.
export function AreaPills({ exclude, align = "start" }: { exclude?: string; align?: "start" | "center" }) {
  return (
    <div className={`flex flex-wrap gap-3 ${align === "center" ? "justify-center" : ""}`}>
      {AREAS.filter((a) => a.slug !== exclude).map((a) => (
        <Link
          key={a.slug}
          href={`/areas/${a.slug}`}
          className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-5 py-3 text-sm font-semibold text-ink shadow-sm transition hover:border-brand hover:text-brand"
        >
          <MapPin size={18} strokeWidth={1.6} className="text-accent" /> {a.name}
        </Link>
      ))}
    </div>
  );
}
