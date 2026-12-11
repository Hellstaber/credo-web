import type { Metadata } from "next";
import Header from "@/components/Header/Header";
import {
  EmigrantsHero,
  EmigrantCard,
  EmigrantCommunity,
  EmigrantContacts,
  EmigrantDeposits,
  EmigrantFaq,
  EmigrantLoans,
  EmigrantOffers,
  EmigrantProductsServices,
  EmigrantRcheuli,
} from "@/components/Emigrants/Emigrants";
import RemoteService from "@/components/Emigrants/RemoteService";
import Remittances from "@/components/Emigrants/Remittances";
import EmigrantRates from "@/components/Emigrants/EmigrantRates";
import BankerForm from "@/components/Emigrants/BankerForm";
import { CALCULATOR_PRODUCTS, MYCREDO_FEATURES } from "@/components/Emigrants/data";
import Calculator from "@/components/Calculator/Calculator";
import MobileBank from "@/components/MobileBank/MobileBank";
import Footer from "@/components/Footer/Footer";

export const metadata: Metadata = {
  title: "კრედო ემიგრანტებისთვის — კრედო ბანკი",
  description: "საბანკო მომსახურება ემიგრანტებისთვის დისტანციურად: ანგარიში, ბარათი, გზავნილები, სესხები, ანაბრები და პირადი ბანკირი.",
};

/* Section order follows the "სეგმენტების ჯორნი — ტაბებით" wireframe, ემიგრანტები tab, level 1 */
export default function EmigrantsPage() {
  return (
    <>
      <Header />
      <main>
        {/* 1 */}
        <EmigrantsHero />
        {/* 2 */}
        <RemoteService />
        {/* 3 */}
        <EmigrantOffers />
        {/* 4 */}
        <Remittances />
        {/* 5 */}
        <EmigrantRates />
        {/* 6 */}
        <EmigrantLoans />
        {/* 7 */}
        <EmigrantDeposits />
        {/* 8 · product cards open their tab here via #calculator/<tab>/<product> */}
        <Calculator
          modes={["loan", "deposit", "exchange"]}
          products={CALCULATOR_PRODUCTS}
          smallHeading
          note="გაანგარიშება საილუსტრაციოა. ზუსტ პირობებს — მათ შორის ეფექტურ საპროცენტო განაკვეთს — განაცხადის შემდეგ მიიღებ."
        />
        {/* 9 */}
        <EmigrantProductsServices />
        {/* 10 */}
        <EmigrantCard />
        {/* 11 */}
        <div id="mycredo">
          <MobileBank phoneImage="/images/emigrants/mobile-phone.png" movingLetters features={MYCREDO_FEATURES} />
        </div>
        {/* 12 */}
        <EmigrantRcheuli />
        {/* 13 */}
        <BankerForm />
        {/* 14 */}
        <EmigrantContacts />
        {/* 15 */}
        <EmigrantCommunity />
        {/* 16 */}
        <EmigrantFaq />
      </main>
      <Footer />
    </>
  );
}
