"use client";

import { useEffect, useMemo, useState } from "react";
import Button from "@/components/Button/Button";
import { caps } from "@/lib/caps";
import { CHANNELS, type Channel } from "./categories";
import styles from "./Emigrants.module.css";
import c from "./Category.module.css";

export type FinderProduct = {
  slug: string;
  name: string;
  text: string;
  href: string;
  group?: string;
  channels: Channel[];
  attrs: [string, string][];
};

type Facet = { key: string; label: string; options: [string, string][]; values: (p: FinderProduct) => string[] };
type Selection = Record<string, string[]>;
type Sort = "popular" | "az";

const CHANNEL_KEY = "channel";

const SORTS: [Sort, string][] = [
  ["popular", "პოპულარული"],
  ["az", "ანბანურად"],
];

type ProductFinderProps = {
  products: FinderProduct[];
  /** The category's own facet (e.g. transfers: domestic / international) */
  facet?: { key: string; label: string; options: [string, string][] };
};

/* Product grid with the category's filter (wireframe: "პროდუქტების ბადე + შიდა ფილტრი").
   A facet shows only when it splits the products; the selection is kept in the URL,
   so a menu link such as ?dir=intl arrives with the filter already set. */
export default function ProductFinder({ products, facet }: ProductFinderProps) {
  const facets = useMemo(() => {
    const all: Facet[] = [];
    if (facet) all.push({ ...facet, values: (p) => (p.group ? [p.group] : []) });
    const channels = (Object.keys(CHANNELS) as Channel[]).map((k): [string, string] => [k, CHANNELS[k]]);
    all.push({ key: CHANNEL_KEY, label: "როგორ მიიღო", options: channels, values: (p) => p.channels });
    // Keep options some product has; drop a facet that can't narrow the list
    return all
      .map((f) => ({ ...f, options: f.options.filter(([v]) => products.some((p) => f.values(p).includes(v))) }))
      .filter((f) => f.options.length > 1);
  }, [products, facet]);

  const empty = useMemo(() => Object.fromEntries(facets.map((f) => [f.key, [] as string[]])), [facets]);
  const [selected, setSelected] = useState<Selection>(empty);
  const [sort, setSort] = useState<Sort>("popular");
  // The URL is read after hydration; until then don't write the empty selection over it
  const [loaded, setLoaded] = useState(false);

  /* Read the filter from the URL once, then mirror changes back into it */
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fromUrl: Selection = { ...empty };
    for (const f of facets) {
      const valid = f.options.map(([v]) => v);
      fromUrl[f.key] = (params.get(f.key)?.split(",") ?? []).filter((v) => valid.includes(v));
    }
    setSelected(fromUrl);
    setLoaded(true);
  }, [facets, empty]);

  useEffect(() => {
    if (!loaded) return;
    const params = new URLSearchParams(window.location.search);
    for (const f of facets) {
      if (selected[f.key]?.length) params.set(f.key, selected[f.key].join(","));
      else params.delete(f.key);
    }
    const query = params.toString();
    window.history.replaceState(null, "", `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`);
  }, [selected, facets, loaded]);

  const matches = (p: FinderProduct, skip?: string) =>
    facets.every((f) => {
      if (f.key === skip) return true;
      const chosen = selected[f.key] ?? [];
      return chosen.length === 0 || f.values(p).some((v) => chosen.includes(v));
    });

  const toggle = (key: string, value: string) =>
    setSelected((current) => {
      const list = current[key] ?? [];
      return { ...current, [key]: list.includes(value) ? list.filter((v) => v !== value) : [...list, value] };
    });

  const clear = () => setSelected(empty);

  let results = products.filter((p) => matches(p));
  // "Popular" keeps the order the content team set
  if (sort === "az") results = [...results].sort((a, b) => a.name.localeCompare(b.name, "ka"));

  const active = facets.flatMap((f) =>
    (selected[f.key] ?? []).map((v) => ({ key: f.key, value: v, label: f.options.find(([o]) => o === v)?.[1] ?? v })),
  );

  const labelOf = (key: string, value: string) => facets.find((f) => f.key === key)?.options.find(([o]) => o === value)?.[1];

  return (
    <section className={`${c.finder} ${facets.length ? "" : c.finderSolo}`} aria-label="პროდუქტები">
      {facets.length > 0 && (
        <aside className={c.filters} aria-label="ფილტრი">
          <div className={c.filtersHead}>
            <h2 className={c.filtersTitle}>ფილტრი</h2>
            {active.length > 0 && (
              <button type="button" className={c.clear} onClick={clear}>
                გასუფთავება
              </button>
            )}
          </div>
          {facets.map((f) => (
            <fieldset key={f.key} className={c.facet}>
              <legend className={c.facetLabel}>{f.label}</legend>
              {f.options.map(([value, label]) => {
                const count = products.filter((p) => matches(p, f.key) && f.values(p).includes(value)).length;
                const on = selected[f.key]?.includes(value) ?? false;
                // As in the wireframe: an option that would leave nothing is hidden, unless it's ticked
                if (count === 0 && !on) return null;
                return (
                  <label key={value} className={`${c.option} ${on ? c.optionOn : ""}`}>
                    <input type="checkbox" checked={on} onChange={() => toggle(f.key, value)} />
                    <span className={c.optionLabel}>{label}</span>
                    <span className={c.optionCount}>{count}</span>
                  </label>
                );
              })}
            </fieldset>
          ))}
        </aside>
      )}

      <div className={c.results}>
        <div className={c.resultsHead}>
          <p className={c.found} aria-live="polite">
            ნაპოვნია {results.length} პროდუქტი
          </p>
          {products.length > 1 && (
          <div className={c.sort} role="radiogroup" aria-label="დალაგება">
            <span>დალაგება:</span>
            {SORTS.map(([id, label]) => (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={sort === id}
                className={`${c.sortOption} ${sort === id ? c.sortOn : ""}`}
                onClick={() => setSort(id)}
              >
                {label}
              </button>
            ))}
          </div>
          )}
        </div>

        {active.length > 0 && (
          <ul className={c.chips} aria-label="არჩეული ფილტრები">
            {active.map((a) => (
              <li key={a.key + a.value}>
                <button type="button" className={c.chip} onClick={() => toggle(a.key, a.value)} aria-label={`მოხსენი: ${a.label}`}>
                  {a.label} <span aria-hidden="true">×</span>
                </button>
              </li>
            ))}
          </ul>
        )}

        {results.length > 0 ? (
          <div className={c.grid}>
            {results.map((p) => (
              <article key={p.slug} className={c.card}>
                <div className={c.cardVisual} aria-hidden="true">
                  <span>{p.name[0]}</span>
                </div>
                <div className={c.cardBody}>
                  <h3 className={c.cardTitle}>{p.name}</h3>
                  <p className={styles.cardText}>{p.text}</p>
                  <div className={c.tags}>
                    {/* A product's facet values double as quick filters */}
                    {facets.flatMap((f) =>
                      f.values(p).map((v) => (
                        <button key={f.key + v} type="button" className={c.tag} onClick={() => toggle(f.key, v)}>
                          {labelOf(f.key, v)}
                        </button>
                      )),
                    )}
                  </div>
                  {p.attrs.length > 0 && (
                    <dl className={c.attrs}>
                      {p.attrs.map(([k, v]) => (
                        <div key={k}>
                          <dt>{k}</dt>
                          <dd>{v}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  <a className={styles.more} href={p.href}>
                    გაიგე მეტი
                    <img src="/icons/arrow-right-primary.svg" width={20} height={20} alt="" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className={c.empty}>
            <h3 className={styles.cardTitle}>ასეთი პროდუქტი ვერ მოიძებნა</h3>
            <p className={styles.cardText}>შეცვალე ან გაასუფთავე ფილტრი.</p>
            <Button size="medium" variant="secondary" onClick={clear} aria-label="ფილტრის გასუფთავება">
              {caps("ფილტრის გასუფთავება")}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
