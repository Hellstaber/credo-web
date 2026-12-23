import type { Metadata } from "next";
import Header from "@/components/Header/Header";
import DepositsHero from "@/components/Deposits/DepositsHero";
import DepositTypes from "@/components/Deposits/DepositTypes";
import DepositCalculator from "@/components/Deposits/DepositCalculator";
import DepositFaq from "@/components/Deposits/DepositFaq";
import { DownloadMycredo } from "@/components/Expats/Sections";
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
      <main className={styles.page}>
        <DepositsHero />
        <DepositTypes />
        <DepositCalculator />
        <DownloadMycredo text="გახსენი ანაბარი და მართე დანაზოგი ერთ აპში." />
        <DepositFaq />
      </main>
      <Footer />
    </div>
  );
}
