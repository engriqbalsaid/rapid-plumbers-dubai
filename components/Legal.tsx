import { Shell } from "./Shell";
import { PageHero, wrap } from "./PageParts";

export type LegalSection = { h: string; p?: string[]; ul?: string[] };

export function LegalPage({ title, crumb, updated, intro, sections }: { title: string; crumb: string; updated: string; intro: string; sections: LegalSection[] }) {
  return (
    <Shell>
      <PageHero title={title} sub={`Last updated: ${updated}`} crumbs={[[crumb]]} />
      <article className={`${wrap} max-w-3xl py-10 text-ink/75`}>
        <p className="text-lg">{intro}</p>
        {sections.map((s, i) => (
          <section key={s.h} className="mt-10">
            <h2 className="text-xl font-bold text-ink">{i + 1}. {s.h}</h2>
            {s.p?.map((t) => <p key={t} className="mt-3">{t}</p>)}
            {s.ul && <ul className="mt-3 list-disc space-y-1.5 pl-5">{s.ul.map((t) => <li key={t}>{t}</li>)}</ul>}
          </section>
        ))}
      </article>
    </Shell>
  );
}
