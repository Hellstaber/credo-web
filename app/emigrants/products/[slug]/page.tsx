import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import Faq from "@/components/Loans/Faq";
import { CategoryOffers } from "@/components/Emigrants/Category";
import { Benefits, DakaviOffers, MycredoStrip, ProductHero, RelatedProducts, Zigzag } from "@/components/Emigrants/Product";
import ProductDetails from "@/components/Emigrants/ProductDetails";
import LeadForm from "@/components/Emigrants/LeadForm";
import { CALCULATOR_PRODUCTS } from "@/components/Emigrants/data";
import { PRODUCT_SLUGS, getProductPage } from "@/components/Emigrants/products";

type Props = { params: Promise<{ slug: string }> };

// Only the segment's products exist; anything else is a 404
export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCT_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getProductPage((await params).slug);
  if (!page) return {};
  return { title: `${page.product.name} — ემიგრანტებისთვის — კრედო ბანკი`, description: page.product.text };
}

/* Level 3 of the "სეგმენტების ჯორნი" wireframe (ემიგრანტები tab), in the order of its loan product page */
export default async function EmigrantProductPage({ params }: Props) {
  const page = getProductPage((await params).slug);
  if (!page) notFound();

  const { product, category, content, calculator, hasForm } = page;
  const calculatorProduct = calculator && CALCULATOR_PRODUCTS[calculator.mode].find((p) => p.id === calculator.id);

  return (
    <>
      <Header />
      <main>
        <ProductHero page={page} />
        <Zigzag rows={content.zigzag} />
        <Benefits items={content.benefits} />
        <ProductDetails
          calculator={calculator && calculatorProduct ? { mode: calculator.mode, product: calculatorProduct } : undefined}
          conditions={[...product.attrs, ...(content.conditions ?? [])]}
          steps={content.steps}
          termsHref="#"
        />
        <Faq items={content.faq} initiallyOpen={0} />
        {hasForm && (
          <LeadForm product={product.slug} productName={product.name} cta={content.cta} withAmount={category.slug === "loans"} />
        )}
        <MycredoStrip title={content.mycredo.title} text={content.mycredo.text} isMain={!hasForm} />
        <RelatedProducts category={category} current={product} />
        <CategoryOffers category={category} />
        <DakaviOffers />
      </main>
      <Footer />
    </>
  );
}
