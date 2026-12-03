import Hero from "@/components/home/Hero";
import BrandIntroduction from "@/components/home/BrandIntroduction";
import ShopByCollection from "@/components/home/ShopByCollection";
import ShopByRitual from "@/components/home/ShopByRitual";
import DoshaBalance from "@/components/home/DoshaBalance";
import HeritageSection from "@/components/home/HeritageSection";
import OurStoryCommunity from "@/components/home/OurStoryCommunity";


export default function Home() {
  return (
    <main>
      <Hero />
      <BrandIntroduction />
      <ShopByCollection />
      <ShopByRitual />
      <DoshaBalance />
      <HeritageSection />
      <OurStoryCommunity />
    </main>
  );
}