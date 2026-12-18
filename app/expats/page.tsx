import type { Metadata } from "next";
import Header from "@/components/Header/Header";
import { ExpatsHero } from "@/components/Expats/Expats";
import { BusinessAccount, CenterContacts, Community, DownloadMycredo, ProductsServices } from "@/components/Expats/Sections";
import Packages from "@/components/Expats/Packages";
import LoanCards from "@/components/Expats/LoanCards";
import DepositColumns from "@/components/Expats/DepositColumns";
import TransfersExchange from "@/components/Expats/TransfersExchange";
import { BANKER, OFFERS_HREF, ONBOARDING, PROMOTIONS, VIDEO_CALL_HREF } from "@/components/Expats/data";
import { SegmentOffers } from "@/components/Emigrants/Emigrants";
import RemoteService from "@/components/Emigrants/RemoteService";
import BankerForm from "@/components/Emigrants/BankerForm";
import Locations from "@/components/Locations/Locations";
import Footer from "@/components/Footer/Footer";
import theme from "@/components/Expats/Theme.module.css";

export const metadata: Metadata = {
  title: "კრედო ექსპატებისთვის — კრედო ბანკი",
  description: "სპეციალური სერვისები და ექსპატ სერვისცენტრები საქართველოში მცხოვრები უცხო ქვეყნის მოქალაქეებისთვის.",
};

/* Section order follows the "სეგმენტების ჯორნი — ტაბებით" wireframe, ექსპატები tab, level 1 */
export default function ExpatsPage() {
  return (
    <div className={theme.theme}>
      <Header />
      <main>
        {/* 1 · the lens hero with the wireframe's campaign strip */}
        <ExpatsHero />
        {/* 2 */}
        <RemoteService id="onboarding" content={{ ...ONBOARDING, primaryHref: VIDEO_CALL_HREF }} toggleInHead />
        <Community />
        {/* 3 */}
        <BusinessAccount />
        {/* 4 */}
        <Packages />
        {/* 5 */}
        <SegmentOffers id="offers" offers={PROMOTIONS} allHref={OFFERS_HREF} />
        {/* 6 */}
        <ProductsServices />
        {/* 7 */}
        <LoanCards />
        {/* 8 */}
        <DepositColumns />
        {/* 9 */}
        <DownloadMycredo />
        {/* 10 */}
        <TransfersExchange />
        {/* 11 */}
        <Locations title="ექსპატ სერვის ცენტრები" />
        <CenterContacts />
        {/* 12 */}
        <BankerForm
          title={BANKER.title}
          description={BANKER.description}
          topics={BANKER.topics}
          consultationTopics={BANKER.consultationTopics}
          countries={BANKER.countries}
          withPersonalId={false}
          defaultDial={BANKER.defaultDial}
        />
      </main>
      <Footer />
    </div>
  );
}
