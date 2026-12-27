import OpenHarvestBatches from "@/components/home/OpenHarvestBatches";
import {
  HeroSection,
  TrustHighlights,
  CropCategories,
  HowItWorks,
  WhyChooseKrishiHaat,
  FeaturedFarms,
  PopularProducts,
  QualityPromise,
  AIHarvestAssistant,
  Testimonials,
  FAQSection,
  FinalCTA,
} from "@/components/home";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustHighlights />
      <CropCategories />
      <OpenHarvestBatches />
      <HowItWorks />
      <WhyChooseKrishiHaat />
      <FeaturedFarms />
      <PopularProducts />
      <QualityPromise />
      <AIHarvestAssistant />
      <Testimonials />
      <FAQSection />
      <FinalCTA />
    </>
  );
}
