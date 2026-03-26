import HeroSection from "@/components/HeroSection";
import MarqueeStrip from "@/components/MarqueeStrip";
import NewArrivals from "@/components/NewArrivals";
import PhilosophySection from "@/components/PhilosophySection";
import CategoryCards from "@/components/CategoryCards";
import EditorialFeature from "@/components/EditorialFeature";
import AccessoriesHighlight from "@/components/AccessoriesHighlight";
import Testimonials from "@/components/Testimonials";
import InstagramFeed from "@/components/InstagramFeed";
import Newsletter from "@/components/Newsletter";

export default function Home() {
  return (
    <>
      <HeroSection />
      <MarqueeStrip />
      <NewArrivals />
      <PhilosophySection />
      <CategoryCards />
      <EditorialFeature />
      <AccessoriesHighlight />
      <Testimonials />
      <InstagramFeed />
      <Newsletter />
    </>
  );
}
