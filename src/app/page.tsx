import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import FeaturedSections from "@/components/FeaturedSections";
import SelectedWork from "@/components/SelectedWork";
import Clients from "@/components/Clients";
import ContactCTA from "@/components/ContactCTA";
import Testimonials from "@/components/Testimonials";
import Blog from "@/components/Blog";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navigation />
      <Hero />
      <Services />
      <FeaturedSections />
      <SelectedWork />
      <Clients />
      <ContactCTA />
      <Testimonials />
      <Blog />
      <Footer />
    </>
  );
}
