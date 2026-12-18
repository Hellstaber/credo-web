"use client";

import { useEffect, useRef, useState } from "react";
import "maplibre-gl/dist/maplibre-gl.css";
import type { Marker } from "maplibre-gl";
import { CENTERS, COMMUNITY, CONTACTS, OPENING, appleMapsUrl, directionsUrl, type Center } from "./data";
import { createMap, type MapApi } from "./centersMap";
import c from "./Centers.module.css";

/* 11 · Expat service centers as Credo-website's expats centers, variant A ("the classic locator"): a list and a live
   map side by side. Picking a center flies the map to it and opens its hours and directions; picking a pin opens its row. */

const external = { target: "_blank", rel: "noreferrer" } as const;
const CARPET = "/images/expats/carpet.svg";
const ALL = "ყველა";
const CITIES: [string, number][] = [
  [ALL, CENTERS.length],
  ["თბილისი", CENTERS.filter((x) => x.city === "თბილისი").length],
  ["ბათუმი", CENTERS.filter((x) => x.city === "ბათუმი").length],
];
const toLngLat = (x: Center): [number, number] => [x.lng, x.lat];

/* ───── time: are the centers open right now (Tbilisi time)? ───── */
type Status = { open: boolean; text: string; day: number };
const DAYS = ["კვირას", "ორშაბათს", "სამშაბათს", "ოთხშაბათს", "ხუთშაბათს", "პარასკევს", "შაბათს"];
const SHORT: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
const mins = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};
function tbilisiNow() {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Tbilisi", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
      .formatToParts(new Date())
      .map((p) => [p.type, p.value]),
  );
  return { day: SHORT[parts.weekday], minute: Number(parts.hour) * 60 + Number(parts.minute) };
}
function statusAt({ day, minute }: { day: number; minute: number }): Status {
  const today = OPENING[day];
  if (today && minute >= mins(today[0]) && minute < mins(today[1])) {
    const left = mins(today[1]) - minute;
    return { open: true, text: left <= 45 ? `ღიაა · იხურება ${left} წუთში` : `ღიაა · ${today[1]}-მდე`, day };
  }
  if (today && minute < mins(today[0])) return { open: false, text: `დაკეტილია · იხსნება ${today[0]}-ზე`, day };
  for (let k = 1; k <= 7; k++) {
    const d = (day + k) % 7;
    if (OPENING[d]) return { open: false, text: `დაკეტილია · იხსნება ${k === 1 ? "ხვალ" : DAYS[d]} ${OPENING[d][0]}-ზე`, day };
  }
  return { open: false, text: "დაკეტილია", day };
}
/* One status serves every center. Null on the server and in the first client render, so hydration matches. */
function useOpenStatus() {
  const [status, setStatus] = useState<Status | null>(null);
  useEffect(() => {
    const tick = () => setStatus(statusAt(tbilisiNow()));
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);
  return status;
}

function StatusLine({ status }: { status: Status | null }) {
  return (
    <span className={c.status} data-open={status?.open || undefined} data-ready={status ? true : undefined}>
      <i />
      {status?.text ?? "ორშ–შაბ"}
    </span>
  );
}

const ROWS: [string, number[], [string, string] | null][] = [
  ["ორშაბათი – პარასკევი", [1, 2, 3, 4, 5], OPENING[1]],
  ["შაბათი", [6], OPENING[6]],
  ["კვირა", [0], null],
];
function HoursTable({ status }: { status: Status | null }) {
  return (
    <dl className={c.hours}>
      {ROWS.map(([label, days, h]) => (
        <div key={label} data-today={status && days.includes(status.day) ? true : undefined}>
          <dt>{label}</dt>
          <dd>{h ? `${h[0]} – ${h[1]}` : "დაკეტილია"}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ───── icons ───── */
const Icon = ({ d, size = 16 }: { d: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);
const ICON = {
  nav: "M12 3 20 20 12 16 4 20z",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2",
  chat: "M4 19.5 5.3 15A8 8 0 1 1 8.6 18.4z",
  out: "M8 16 16 8M9 8h7v7",
};

function Directions({ center }: { center: Center }) {
  return (
    <div className={c.actions}>
      <a className={c.go} href={directionsUrl(center)} {...external}>
        <Icon d={ICON.nav} size={15} />
        მარშრუტი
      </a>
      <a className={c.goGhost} href={appleMapsUrl(center)} {...external}>
        Apple Maps
      </a>
    </div>
  );
}

const PHONE = CONTACTS.find((x) => x.href.startsWith("tel:"))!;
const WHATSAPP = CONTACTS.find((x) => x.title === "WhatsApp")!;
const FACEBOOK = COMMUNITY.find((x) => x.id === "facebook")!;

function Contacts() {
  return (
    <ul className={c.contacts}>
      <li>
        <a href={PHONE.href}>
          <Icon d={ICON.phone} />
          {PHONE.detail}
        </a>
      </li>
      <li>
        <a href={WHATSAPP.href} {...external}>
          <Icon d={ICON.chat} />
          WhatsApp
        </a>
      </li>
      <li>
        <a href={FACEBOOK.href} {...external}>
          <Icon d={ICON.out} />
          ექსპატების Facebook ჯგუფი
        </a>
      </li>
    </ul>
  );
}

/* ───── map plumbing ───── */

/* True once the element is within a screen of the viewport */
function useNear(margin = "400px") {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);
  return [ref, near] as const;
}

function useMap(start: boolean, options: { center: [number, number]; zoom: number }) {
  const container = useRef<HTMLDivElement>(null);
  const [api, setApi] = useState<MapApi | null>(null);
  const opts = useRef(options);
  useEffect(() => {
    if (!start || !container.current) return;
    let gone = false;
    let made: MapApi["map"] | undefined;
    createMap(container.current, opts.current)
      .then((res) => {
        made = res.map;
        if (gone) {
          made.remove();
          return;
        }
        if (made.loaded()) setApi(res);
        else made.once("load", () => !gone && setApi(res));
      })
      .catch((err) => console.warn("Map failed to load", err));
    return () => {
      gone = true;
      made?.remove();
      setApi(null);
    };
  }, [start]);
  return [container, api] as const;
}

/* A pin: the expats carpet medallion in a white ring */
function pinElement(label: string, onClick: () => void) {
  const el = document.createElement("button");
  el.type = "button";
  el.className = c.pin;
  el.innerHTML = `<span class="${c.pinPulse}"></span><span class="${c.pinHead}"><img src="${CARPET}" alt=""></span>`;
  el.setAttribute("aria-label", label);
  el.addEventListener("click", (e) => {
    e.stopPropagation();
    onClick();
  });
  return el;
}

function usePins(api: MapApi | null, active: string | null, onPick: (id: string) => void) {
  const markers = useRef<Record<string, Marker>>({});
  const pick = useRef(onPick);
  pick.current = onPick;
  useEffect(() => {
    if (!api) return;
    const made: Record<string, Marker> = {};
    for (const center of CENTERS) {
      const el = pinElement(`${center.district}, ${center.city}`, () => pick.current(center.id));
      made[center.id] = new api.lib.Marker({ element: el, anchor: "bottom" }).setLngLat(toLngLat(center)).addTo(api.map);
    }
    markers.current = made;
    return () => {
      Object.values(made).forEach((m) => m.remove());
      markers.current = {};
    };
  }, [api]);
  useEffect(() => {
    for (const [id, m] of Object.entries(markers.current)) {
      const el = m.getElement();
      if (id === active) {
        el.dataset.active = "true";
        el.style.zIndex = "2";
      } else {
        delete el.dataset.active;
        el.style.zIndex = "1";
      }
    }
  }, [api, active]);
}

/* Fits the camera to a set of centers (one center gets a street-level zoom) */
function frame(api: MapApi, list: Center[], { padding = 72, zoom = 15.2, duration = 1600 } = {}) {
  if (!list.length) return;
  const { map, lib } = api;
  if (list.length === 1) {
    map.flyTo({ center: toLngLat(list[0]), zoom, duration, curve: 1.6 });
    return;
  }
  const b = new lib.LngLatBounds();
  list.forEach((x) => b.extend(toLngLat(x)));
  map.fitBounds(b, { padding, duration, maxZoom: 14 });
}

export default function Centers({ title = "ექსპატ სერვის ცენტრები" }: { title?: string }) {
  const [ref, near] = useNear();
  const status = useOpenStatus();
  const [city, setCity] = useState(ALL);
  const [active, setActive] = useState<string | null>(null);
  const list = city === ALL ? CENTERS : CENTERS.filter((x) => x.city === city);
  const [box, api] = useMap(near, { center: [43.2, 41.75], zoom: 6.2 });
  usePins(api, active, (id) => {
    setActive(id);
    setCity(ALL);
  });
  useEffect(() => {
    if (!api) return;
    frame(api, active ? CENTERS.filter((x) => x.id === active) : list);
  }, [api, active, city]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section id="locations" className={c.section} aria-labelledby="centers-heading">
      <div className={c.head}>
        <div className={c.heading}>
          <h2 id="centers-heading">
            {title}
            <span>ბანკი პირისპირ, ინგლისურად.</span>
          </h2>
          <p>სამი ცენტრი თბილისში და ერთი ბათუმში — სპეციალისტებით, რომლებიც ყოველდღე ექსპატებს ემსახურებიან.</p>
        </div>
        <Contacts />
      </div>
      <div className={c.frame} ref={ref}>
        <div className={c.panel}>
          <div className={c.seg} role="group" aria-label="ქალაქის ფილტრი">
            {CITIES.map(([name, n]) => (
              <button
                key={name}
                type="button"
                aria-pressed={city === name}
                onClick={() => {
                  setCity(name);
                  setActive(null);
                }}
              >
                {name}
                <span>{n}</span>
              </button>
            ))}
          </div>
          <ul className={c.list}>
            {list.map((x) => {
              const on = x.id === active;
              return (
                <li key={x.id} data-active={on || undefined}>
                  <button type="button" className={c.item} aria-expanded={on} onClick={() => setActive(on ? null : x.id)}>
                    <span className={c.num}>{String(CENTERS.indexOf(x) + 1).padStart(2, "0")}</span>
                    <span className={c.text}>
                      <b>{x.district}</b>
                      <span>{x.address}</span>
                      <small>{x.city}</small>
                    </span>
                  </button>
                  <div className={c.more} aria-hidden={!on}>
                    <div>
                      <StatusLine status={status} />
                      <HoursTable status={status} />
                      <Directions center={x} />
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
          <footer className={c.foot}>
            <StatusLine status={status} />
            <span>ერთნაირი საათები ყველა ცენტრში</span>
          </footer>
        </div>
        <div className={c.map}>
          <div ref={box} className={c.mapBox} />
        </div>
      </div>
    </section>
  );
}
