import FeaturedProducts from "@/components/FeaturedProducts";
import ShopHero from "@/components/ecommerce/ShopHero";
import CategoryStickyNav from "@/components/ecommerce/CategoryStickyNav";
import ShopProductGrid from "@/components/ecommerce/ShopProductGrid";
import CategoryIconRow from "@/components/ecommerce/CategoryIconRow";
import ShopShell from "@/components/ecommerce/ShopShell";
import { getHomeData } from "@/lib/getHomeData";
import { supabasePublic } from "@/lib/supabasePublic";

export const revalidate = 60;

export const metadata = { title: "Shop — Ola Wood" };

export default async function Shop() {
  const { categories, allCategories, featuredProducts } = await getHomeData();
  const { data: allSlides } = await supabasePublic
    .from("shop_hero_slides")
    .select("*")
    .order("sort_order", { ascending: true });
  // Rows from before the placement column existed count as shop slides.
  const shopSlides = (allSlides || []).filter((s) => !s.placement || s.placement === "shop");

  return (
    <ShopShell>
      <ShopHero slides={shopSlides} />
      <CategoryIconRow categories={allCategories} />
      {categories.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-40 px-6 text-center">
          <span className="label text-shop-mute mb-3">Collection Coming</span>
          <h2 className="font-display text-3xl text-shop-text">Add your first product from the admin panel.</h2>
        </div>
      ) : (
        <>
          <CategoryStickyNav categories={categories} />
          {categories.map((cat, i) => (
            <ShopProductGrid key={cat.slug} category={cat} products={cat.products} priority={i === 0} />
          ))}
        </>
      )}
      <FeaturedProducts products={featuredProducts} dark />
    </ShopShell>
  );
}
