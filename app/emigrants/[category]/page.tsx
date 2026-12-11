import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import { CategoryHead, CategoryOffers, OtherCategories } from "@/components/Emigrants/Category";
import ProductFinder from "@/components/Emigrants/ProductFinder";
import CallbackStrip from "@/components/Emigrants/CallbackStrip";
import { CATEGORY_SLUGS, getCategory, productUrl } from "@/components/Emigrants/categories";

type Props = { params: Promise<{ category: string }> };

// Only the seven categories exist; anything else is a 404
export const dynamicParams = false;

export function generateStaticParams() {
  return CATEGORY_SLUGS.map((category) => ({ category }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = getCategory((await params).category);
  if (!category) return {};
  return { title: `${category.title} — კრედო ბანკი`, description: category.lead };
}

/* Level 2 of the "სეგმენტების ჯორნი" wireframe (ემიგრანტები tab): one template for every category */
export default async function EmigrantCategoryPage({ params }: Props) {
  const category = getCategory((await params).category);
  if (!category) notFound();

  const products = category.products.map((product) => ({ ...product, href: productUrl(product.slug) }));

  return (
    <>
      <Header />
      <main>
        <CategoryHead category={category} />
        <ProductFinder products={products} facet={category.facet} />
        <CategoryOffers category={category} />
        <OtherCategories current={category.slug} />
        <CallbackStrip category={category.slug} />
      </main>
      <Footer />
    </>
  );
}
