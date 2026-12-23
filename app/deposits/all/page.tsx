import type { Metadata } from "next";
import Header from "@/components/Header/Header";
import DepositTypes from "@/components/Deposits/DepositTypes";
import Footer from "@/components/Footer/Footer";
import theme from "@/components/Expats/Theme.module.css";
import styles from "@/components/Deposits/Deposits.module.css";

export const metadata: Metadata = {
  title: "ყველა ანაბარი - კრედო ბანკი",
  description: "კრედო ბანკის შვიდი ანაბარი ერთ გვერდზე: პირობები, ვადები და სარგებელი.",
};

export default function AllDepositsPage() {
  return (
    <div className={theme.theme}>
      <Header />
      <main className={styles.list}>
        <DepositTypes all />
      </main>
      <Footer />
    </div>
  );
}
