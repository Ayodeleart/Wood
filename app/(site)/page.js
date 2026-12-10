import Hero from "@/components/Hero";
import BrandStory from "@/components/BrandStory";
import CategoryTiles from "@/components/CategoryTiles";
import NeedsGrid from "@/components/NeedsGrid";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import FeaturedProducts from "@/components/FeaturedProducts";
import Footer from "@/components/Footer";
import MobileCTABar from "@/components/MobileCTABar";
import CategoryStickyNav from "@/components/ecommerce/CategoryStickyNav";
import ShopProductGrid from "@/components/ecommerce/ShopProductGrid";
import InstalledAppRedirect from "@/components/InstalledAppRedirect";
import { getHomeData } from "@/lib/getHomeData";
import { supabasePublic } from "@/lib/supabasePublic";
import { redirect } from "next/navigation";

export const revalidate = 60;

// Marketing landing page only. The store lives at /shop.
export default async function Home({ searchParams }) {
  const params = await searchParams;
  // Old links to the shop on "/" keep working.
  if (params?.preview === "shop") redirect("/shop");
  if (params?.welcome === "1") redirect("/shop?welcome=1");

  const { categories, featuredProducts } = await getHomeData();
  const { data: slides } = await supabasePublic
    .from("shop_hero_slides")
    .select("*")
    .eq("placement", "landing")
    .order("sort_order", { ascending: true });
  const landingSlides = slides || [];

  return (
    <>
      <InstalledAppRedirect />
      <main className="flex-1">
      <Hero slides={landingSlides} />
      <BrandStory />
      <CategoryTiles categories={categories} />
      <NeedsGrid />
      <FeaturedProducts products={featuredProducts} />
      {categories.length > 0 && (
        <div className="shop-light border-t border-shop-line">
          <div className="flex flex-col items-center text-center px-6 pt-16 pb-8">
            <span className="label text-shop-mute mb-3">The Full Collection</span>
            <h3 className="font-display text-2xl md:text-3xl text-shop-text">Browse our full showroom</h3>
          </div>
          <CategoryStickyNav categories={categories} />
          {categories.map((cat, i) => (
            <ShopProductGrid key={cat.slug} category={cat} products={cat.products} priority={i === 0} />
          ))}
        </div>
      )}
      <Services />
      <WhyChooseUs />
      <Footer categories={categories} />
      <MobileCTABar />
      <script src="https://portfolio-zeta-ochre-19.vercel.app/raven-showcase.js" async></script>
    </main>
    </>
  );
}
