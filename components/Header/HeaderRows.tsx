"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import * as NavigationMenu from "@radix-ui/react-navigation-menu";
import Button from "@/components/Button/Button";
import { ConsumerPanel } from "./ConsumerMenu";
import SpaceMenu, { SPACE_LINKS } from "./SpaceMenu";
import { useDesktopNavigationMotion } from "./useDesktopNavigationMotion";
import styles from "./Header.module.css";

type NavItem = {
  id: string;
  label: string;
  hasMenu: boolean;
  menu?: string;
};

type Segment = { id: string; label: string; href: string };

// Top row: customer segments (Figma 1244:3693). ბიზნესი has no page yet.
export const SEGMENTS: Segment[] = [
  { id: "physical", label: "ფიზიკური", href: "/" },
  { id: "business", label: "ბიზნესი", href: "#" },
  { id: "emigrants", label: "ემიგრანტები", href: "/emigrants" },
  { id: "expats", label: "ექსპატები", href: "/expats" },
];

// Version 3 (Figma 1367:2549): business split in two; neither has a page yet
export const SEGMENTS_WIDE: Segment[] = [
  { id: "physical", label: "ფიზიკური პირი", href: "/" },
  { id: "small-business", label: "მცირე ბიზნესი", href: "#" },
  { id: "medium-business", label: "საშუალო ბიზნესი", href: "#" },
  { id: "emigrants", label: "ემიგრანტები", href: "/emigrants" },
  { id: "expats", label: "ექსპატები", href: "/expats" },
];

// Second row: section navigation; სივრცე only where the version shows it
const NAV_ITEMS: NavItem[] = [
  { id: "products", label: "პროდუქტები", hasMenu: true, menu: "consumer" },
  { id: "services", label: "სერვისები", hasMenu: false },
  { id: "offers", label: "შეთავაზებები", hasMenu: false },
  { id: "space", label: "სივრცე", hasMenu: true },
  { id: "about", label: "ჩვენ შესახებ", hasMenu: true },
  { id: "contact", label: "კონტაქტი", hasMenu: false },
];

type HeaderRowsProps = {
  segments?: Segment[];
  /** Show the სივრცე dropdown in the nav row (version 3) */
  withSpace?: boolean;
  /** Tighter segment padding: five segments overlap the buttons at Figma's spacing (version 3) */
  compactSegments?: boolean;
};

// Two-row header: version 2 (Figma 1244:3693) and, with props, version 3 (Figma 1367:2549)
export default function HeaderRows({ segments = SEGMENTS, withSpace = false, compactSegments = false }: HeaderRowsProps) {
  const pathname = usePathname();
  const segmentId = segments.find((segment) => segment.href !== "/" && segment.href === pathname)?.id ?? "physical";
  const navItems = NAV_ITEMS.filter((item) => withSpace || item.id !== "space");
  // სივრცე stays marked on its own pages (რჩეული, emigrants, expats)
  const onSpacePage = SPACE_LINKS.some((link) => link.href === pathname);
  const [lang, setLang] = useState<"EN" | "KA">("EN");
  // Tablet/mobile menu (≤1279px, where the desktop nav no longer fits); not in the Figma design, kept in the site's existing styles
  const [mobileOpen, setMobileOpen] = useState(false);
  const nav = useDesktopNavigationMotion();
  const { value, visualValue, close } = nav;

  return (
    <header className={`${styles.header} ${compactSegments ? styles.headerCompact : ""}`}>
      <div className={styles.top}>
        <div className={styles.left}>
          <a href="/" className={styles.logo} aria-label="კრედო ბანკი">
            <img
              className={styles.logoMark}
              src="/icons/logo-mark.svg"
              width={29.1228}
              height={29.1778}
              alt=""
            />
            <img
              className={styles.logoText}
              src="/icons/logo-text.svg"
              width={152.607}
              height={15.9661}
              alt=""
            />
          </a>

          <nav className={styles.segments} aria-label="სეგმენტები">
            {segments.map((segment) => (
              <a
                key={segment.id}
                href={segment.href}
                className={`${styles.segment} ${segment.id === segmentId ? styles.segmentActive : ""}`}
                aria-current={segment.id === segmentId ? "page" : undefined}
              >
                {segment.label}
              </a>
            ))}
          </nav>
        </div>

        <div className={styles.right}>
          <div className={styles.actions}>
            {/* CAPS style for Georgian is written in Mtavruli (see Button.module.css) */}
            <Button variant="secondary" aria-label="ვიდეო ბანკი">
              ᲕᲘᲓᲔᲝ ᲑᲐᲜᲙᲘ
            </Button>
            <Button variant="primary">MYCREDO</Button>
          </div>

          <div className={styles.utilities}>
            <button className={styles.search} aria-label="ძიება">
              <img src="/icons/search.svg" width={16} height={16} alt="" />
            </button>
            <button
              className={styles.lang}
              onClick={() => setLang(lang === "EN" ? "KA" : "EN")}
              aria-label="ენის შეცვლა"
            >
              <img src="/icons/globe.svg" width={20} height={20} alt="" />
              <span>{lang}</span>
            </button>
            <button
              className={styles.burger}
              aria-label={mobileOpen ? "მენიუს დახურვა" : "მენიუს გახსნა"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen((open) => !open)}
            >
              <span data-open={mobileOpen} />
            </button>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        {/* Radix navigation + motion hook from Credo-web-variants; "პროდუქტები" opens the consumer menu */}
        <NavigationMenu.Root
          ref={nav.frameRef}
          className={`site-nav-frame ${styles.nav}`}
          value={value}
          onValueChange={nav.changeValue}
          delayDuration={100}
          skipDelayDuration={300}
          aria-label="მთავარი ნავიგაცია"
          data-open={nav.presented}
          data-expanded={Boolean(value)}
          data-phase={nav.phase}
          data-input={nav.input}
          onKeyDownCapture={nav.onKeyDownCapture}
          onPointerMoveCapture={nav.onPointerMoveCapture}
        >
          <NavigationMenu.List className={styles.navList}>
            {navItems.map((item) => {
              const isActive = item.id === "space" && onSpacePage;
              const className = `${styles.navItem} ${isActive ? styles.navItemActive : ""}`;
              const content = (
                <>
                  <span className={styles.navLabel}>{item.label}</span>
                  {item.hasMenu && (
                    <img
                      className="site-trigger-chevron"
                      src="/icons/chevron-down.svg"
                      width={20}
                      height={20}
                      alt=""
                    />
                  )}
                </>
              );

              if (item.menu) {
                return (
                  <NavigationMenu.Item key={item.id} value={item.menu} className={styles.navSlot}>
                    <NavigationMenu.Trigger className={className} data-nav-trigger={item.menu}>
                      {content}
                    </NavigationMenu.Trigger>
                    {nav.presented && (
                      <NavigationMenu.Content
                        forceMount
                        ref={nav.registerPanel}
                        className="site-nav-content"
                        data-panel={item.menu}
                        data-visible={item.menu === visualValue}
                        data-side="end"
                        inert={item.menu !== value ? true : undefined}
                        aria-hidden={item.menu !== value}
                      >
                        <ConsumerPanel onChoose={close} />
                      </NavigationMenu.Content>
                    )}
                  </NavigationMenu.Item>
                );
              }

              if (item.id === "space") {
                return (
                  <SpaceMenu key={item.id} className={className}>
                    {content}
                  </SpaceMenu>
                );
              }

              return (
                <li key={item.id} className={styles.navSlot}>
                  <button className={className}>{content}</button>
                </li>
              );
            })}
          </NavigationMenu.List>
          <div className="site-viewport-position">
            <NavigationMenu.Viewport
              forceMount
              ref={nav.viewportRef}
              className="site-nav-viewport"
              inert={!value ? true : undefined}
              aria-hidden={!value}
            />
          </div>
        </NavigationMenu.Root>
      </div>
      <div className="site-nav-backdrop" data-open={Boolean(value)} data-input={nav.input} aria-hidden="true" onPointerDown={close} />

      {mobileOpen && (
        <nav id="mobile-menu" className={styles.mobileMenu} aria-label="მობილური ნავიგაცია">
          <div className={styles.mobileSegments}>
            {segments.map((segment) => (
              <a
                key={segment.id}
                href={segment.href}
                className={`${styles.segment} ${segment.id === segmentId ? styles.segmentActive : ""}`}
                aria-current={segment.id === segmentId ? "page" : undefined}
              >
                {segment.label}
              </a>
            ))}
          </div>
          <ul>
            <li>
              <a href="/loans">სესხები</a>
            </li>
            {navItems.slice(1).map((item) => (
              <li key={item.id}>
                <a href="#">{item.label}</a>
                {item.id === "space" && (
                  <ul className={styles.mobileSubmenu}>
                    {SPACE_LINKS.map((link) => (
                      <li key={link.label}>
                        <a href={link.href}>{link.label}</a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <div className={styles.mobileActions}>
            <Button href="#" variant="secondary" aria-label="ვიდეო ბანკი">
              ᲕᲘᲓᲔᲝ ᲑᲐᲜᲙᲘ
            </Button>
            <Button href="#" variant="primary">
              MYCREDO
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}
