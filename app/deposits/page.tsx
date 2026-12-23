import type { Metadata } from "next";
import Header from "@/components/Header/Header";
import DepositsHero from "@/components/Deposits/DepositsHero";
import DepositTypes from "@/components/Deposits/DepositTypes";
import { CALCULATOR_PRODUCTS, FAQ } from "@/components/Deposits/data";
import Calculator from "@/components/Calculator/Calculator";
import MobileBank from "@/components/MobileBank/MobileBank";
import Faq from "@/components/Loans/Faq";
import Footer from "@/components/Footer/Footer";
import theme from "@/components/Expats/Theme.module.css";
import styles from "@/components/Deposits/Deposits.module.css";

export const metadata: Metadata = {
  title: "ანაბრები - კრედო ბანკი",
  description: "ვადიანი, ზრდადი, მოთხოვნამდე და სხვა ანაბრები კრედო ბანკში. გამოთვალე სარგებელი და გახსენი ანაბარი.",
};

export default function DepositsPage() {
  return (
    <div className={theme.theme}>
      <Header />
      <main>
        <DepositsHero />
        <DepositTypes />
        <Calculator modes={["deposit"]} products={{ deposit: CALCULATOR_PRODUCTS }} />
        <div className={styles.app}>
          <MobileBank />
        </div>
        <Faq items={FAQ} initiallyOpen={0} />
      </main>
      <Footer />
    </div>
  );
}
