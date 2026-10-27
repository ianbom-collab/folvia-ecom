import { HeroSection } from "@/components/home/hero-section";
import { CollectionSlider } from "@/components/home/collection-slider";
import { EditorialBanner } from "@/components/home/editorial-banner";
import { GalleryGrid } from "@/components/home/gallery-grid";
import { FeaturedProducts } from "@/components/home/featured-products";
import { MissionBanner } from "@/components/home/mission-banner";

export default function HomePage() {
  return (
    <div className="flex flex-col w-full">
      <HeroSection />
      <CollectionSlider />
      <EditorialBanner />
      <GalleryGrid />
      <FeaturedProducts />
      <MissionBanner />
    </div>
  );
}
