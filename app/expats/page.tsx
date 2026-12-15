import type { Metadata } from "next";
import Header from "@/components/Header/Header";
import { ExpatsHero } from "@/components/Expats/Expats";
import ExpatsHeroNew from "@/components/Expats/HeroNew";
import HeroSwitch from "@/components/Expats/HeroSwitch";
import { BusinessAccount, CenterContacts, DownloadMycredo, ProductsServices } from "@/components/Expats/Sections";
import Packages from "@/components/Expats/Packages";
import PromoRail from "@/components/Expats/PromoRail";
import RateProducts from "@/components/Expats/RateProducts";
import TransfersExchange from "@/components/Expats/TransfersExchange";
import { BANKER, ONBOARDING, VIDEO_CALL_HREF } from "@/components/Expats/data";
import RemoteService from "@/components/Emigrants/RemoteService";
import BankerForm from "@/components/Emigrants/BankerForm";
import Locations from "@/components/Locations/Locations";
import Footer from "@/components/Footer/Footer";

export const metadata: Metadata = {
  title: "კრედო ექსპატებისთვის — კრედო ბანკი",
  description: "სპეციალური სერვისები და ექსპატ სერვისცენტრები საქართველოში მცხოვრები უცხო ქვეყნის მოქალაქეებისთვის.",
};

/* Section order follows the "სეგმენტების ჯორნი — ტაბებით" wireframe, ექსპატები tab, level 1 */
export default function ExpatsPage() {
  return (
    <>
      <Header />
      <main>
        {/* 1 · the "ჰერო" review switcher picks the current hero (1) or the wireframe's (2) */}
        <HeroSwitch current={<ExpatsHero />} next={<ExpatsHeroNew />} />
        {/* 2 */}
        <RemoteService id="onboarding" content={{ ...ONBOARDING, primaryHref: VIDEO_CALL_HREF }} toggleInHead />
        {/* 3 */}
        <BusinessAccount />
        {/* 4 */}
        <Packages />
        {/* 5 */}
        <PromoRail />
        {/* 6 */}
        <ProductsServices />
        {/* 7 */}
        <RateProducts kind="loan" />
        {/* 8 */}
        <RateProducts kind="deposit" />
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
    </>
  );
}
