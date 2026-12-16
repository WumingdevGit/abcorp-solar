import Hero from "../components/Hero";
import HomeTrust from "../components/HomeTrust";
import HomeAboutTeaser from "../components/HomeAboutTeaser";
import HomeServices from "../components/HomeServices";
import HomeHowItWorks from "../components/HomeHowItWorks";
import HomeGalleryTeaser from "../components/HomeGalleryTeaser";
import HomeQuoteCTA from "../components/HomeQuoteCTA";
import HomeFinalCTA from "../components/HomeFinalCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <HomeTrust />
      <HomeAboutTeaser />
      <HomeServices />
      <HomeHowItWorks />
      <HomeGalleryTeaser />
      <HomeQuoteCTA />
      <HomeFinalCTA />
    </>
  );
}
