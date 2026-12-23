import type { Metadata } from "next";
import Header from "@/components/Header/Header";
import { ExpatsHero } from "@/components/Expats/Expats";
import { DownloadMycredo, ProductsServices } from "@/components/Expats/Sections";
import Packages from "@/components/Expats/Packages";
import LoansDeposits from "@/components/Expats/LoansDeposits";
import TransfersExchange from "@/components/Expats/TransfersExchange";
import Offers from "@/components/Expats/Offers";
import { OFFERS_HREF, PROMOTIONS } from "@/components/Expats/data";
import OpenAccount from "@/components/Expats/OpenAccount";
import Booking from "@/components/Expats/booking/Booking";
import Centers from "@/components/Expats/Centers";
import Footer from "@/components/Footer/Footer";
import theme from "@/components/Expats/Theme.module.css";
import GridOverlays from "@/components/Expats/GridOverlays";

export const metadata: Metadata = {
  title: "კრედო ექსპატებისთვის - კრედო ბანკი",
  description: "სპეციალური პირობები და ექსპატ სერვისცენტრები საქართველოში მცხოვრები უცხოელებისთვის.",
};

/* Section order follows the "სეგმენტების ჯორნი — ტაბებით" wireframe, ექსპატები tab, level 1, but the offers come before the packages */
export default function ExpatsPage() {
  return (
    <div className={theme.theme}>
      <Header />
      <main>
        {/* 1 · the lens hero with the wireframe's campaign strip */}
        <ExpatsHero />
        {/* 2 */}
        <OpenAccount />
        {/* 5, moved above 4 */}
        <Offers id="offers" offers={PROMOTIONS} allHref={OFFERS_HREF} />
        {/* 4 */}
        <Packages />
        {/* 6 */}
        <ProductsServices />
        {/* 7 and 8 */}
        <LoansDeposits />
        {/* 9 */}
        <DownloadMycredo />
        {/* 10 */}
        <TransfersExchange />
        {/* 11 */}
        <Centers />
        {/* 12 */}
        <Booking />
      </main>
      <Footer />
      <GridOverlays />
    </div>
  );
}
