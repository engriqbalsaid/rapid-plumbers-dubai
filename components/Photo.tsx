// Photo slot with a gradient fallback behind the image. Always pass descriptive alt text (image SEO).
export function Photo({ src, alt, className = "", priority = false, children }: { src: string; alt: string; className?: string; priority?: boolean; children?: React.ReactNode }) {
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br from-[#d7ece6] to-[#5fa898] ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} decoding="async" className="absolute inset-0 h-full w-full object-cover" />
      {children}
    </div>
  );
}

export function Gallery({ items, cols = "sm:grid-cols-3", suffix = "" }: { items: { src: string; alt: string }[]; cols?: string; suffix?: string }) {
  return (
    // Three images would leave a lonely one on its own row in 2 columns, so stack them 1-up on phones.
    <div className={`grid gap-3 ${items.length === 3 ? "grid-cols-1" : "grid-cols-2"} ${cols}`}>
      {items.map((i) => (
        <figure key={i.src} className="overflow-hidden rounded-xl border border-black/5 bg-white shadow-sm">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={i.src} alt={`${i.alt}${suffix}`} width={301} height={250} loading="lazy" decoding="async" className="aspect-[301/250] w-full object-cover" />
        </figure>
      ))}
    </div>
  );
}
