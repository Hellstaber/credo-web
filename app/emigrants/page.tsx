import type { Metadata } from "next";
import Header from "@/components/Header/Header";
import {
  EmigrantsHero,
  EmigrantContacts,
  EmigrantOffers,
  EmigrantOnboarding,
  EmigrantProducts,
} from "@/components/Emigrants/Emigrants";
import Calculator from "@/components/Calculator/Calculator";
import MobileBank from "@/components/MobileBank/MobileBank";
import Locations from "@/components/Locations/Locations";
import Footer from "@/components/Footer/Footer";

export const metadata: Metadata = {
  title: "კრედო ემიგრანტებისთვის — კრედო ბანკი",
  description: "საბანკო მომსახურება ემიგრანტებისთვის: ანაბრები, სესხები, გზავნილები და ვიდეობანკინგი.",
};

export default function EmigrantsPage() {
  return (
    <>
      <Header />
      <main>
        <EmigrantsHero />
        <EmigrantContacts />
        <EmigrantOffers />
        <EmigrantOnboarding />
        <Calculator
          loanOnly
          smallHeading
          note="გაანგარიშება საილუსტრაციოა. ზუსტ პირობებს — მათ შორის ეფექტურ საპროცენტო განაკვეთს — განაცხადის შემდეგ მიიღებ."
        />
        <MobileBank phoneImage="/images/emigrants/mobile-phone.png" movingLetters />
        <EmigrantProducts />
        <Locations />
      </main>
      <Footer />
    </>
  );
}
