import Hero from "../components/Hero";
import TrustHighlights from "../components/TrustHighlights";
import About from "../components/About";
import Services from "../components/Services";
import WhyChooseUs from "../components/WhyChooseUs";
import Solutions from "../components/Solutions";
import ProjectGallery from "../components/ProjectGallery";
import HowItWorks from "../components/HowItWorks";
import Testimonials from "../components/Testimonials";
import QuoteSection from "../components/QuoteSection";
import FAQ from "../components/FAQ";
import ContactCTA from "../components/ContactCTA";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <TrustHighlights />
      <About />
      <Services />
      <WhyChooseUs />
      <Solutions />
      <ProjectGallery />
      <HowItWorks />
      <Testimonials />
      <QuoteSection />
      <FAQ />
      <ContactCTA />
      <Footer />
    </main>
  );
}
