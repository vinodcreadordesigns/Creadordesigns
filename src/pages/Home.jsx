import Hero from "../sections/Hero";
import About from "../sections/About";
import StickyScroll from "../sections/StickyScroll";
import Marquee from "../sections/Marquee";
import SelectedWork from "../sections/SelectedWork";
import Services from "../sections/Services";
import Process from "../sections/Process";
import Pricing from "../sections/Pricing";
import Testimonials from "../sections/Testimonials";
import Faq from "../sections/Faq";
import Cta from "../sections/Cta";

export default function Home({ onContact }) {
  return (
    <>
      <Hero onContact={onContact} />
      <About />
      <StickyScroll />
      <Marquee />
      <SelectedWork />
      <Services />
      <Process onContact={onContact} />
      <Pricing />
      <Testimonials />
      <Faq />
      <Cta onContact={onContact} />
    </>
  );
}
