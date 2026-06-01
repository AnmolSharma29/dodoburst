import Hero from "../components/sections/Hero.jsx";
import Stats from "../components/sections/Stats.jsx";
import FeaturedProperties from "../components/sections/FeaturedProperties.jsx";
import Features from "../components/sections/Features.jsx";
import Locality from "../components/sections/Locality.jsx";
import Testimonials from "../components/sections/Testimonials.jsx";
import ContactBand from "../components/ContactBand.jsx";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Stats />
      <FeaturedProperties />
      <Features />
      <Locality />
      <Testimonials />
      <ContactBand />
    </main>
  );
}
