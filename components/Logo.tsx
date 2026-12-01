export function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="Rapid Plumbers Dubai logo mark">
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#14806e" />
          <stop offset="1" stopColor="#073a33" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#lg)" />
      {/* water drop */}
      <path d="M32 9C32 9 15 28 15 39a17 17 0 0 0 34 0C49 28 32 9 32 9Z" fill="#fff" />
      {/* speed bolt */}
      <path d="M35.5 25 24 42h8l-3 11 13-19h-8.5Z" fill="#f5a623" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark />
      <span className="leading-none">
        <span className={`block text-[22px] font-extrabold tracking-tight ${light ? "text-white" : "text-brand"}`}>
          Rapid
        </span>
        <span
          className={`mt-0.5 block text-[10px] font-bold uppercase tracking-[0.2em] ${
            light ? "text-white/70" : "text-accent-dark"
          }`}
        >
          Plumbers Dubai
        </span>
      </span>
    </span>
  );
}
