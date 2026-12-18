"use client";

import { MenuJHeader } from "@/components/SiteHeader/nav-variants/MenuJHeader";

/** The site's header: Credo-website's "Menu J · Blue bar" (components/SiteHeader). A white row with the logo and the
    segments, the sections on a Credo-blue bar, the products panel with its categories and search, and the mobile menu. */
export default function Header() {
  return <MenuJHeader switchable={false} />;
}
