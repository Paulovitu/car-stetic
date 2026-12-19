import { Hero } from '../components/sections/Hero';
import { About } from '../components/sections/About';
import { Services } from '../components/sections/Services';
import { Packages } from '../components/sections/Packages';
import { Gallery } from '../components/sections/Gallery';
import { BeforeAfter } from '../components/sections/BeforeAfter';
import { Testimonials } from '../components/sections/Testimonials';
import { Contact } from '../components/sections/Contact';

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Packages />
      <Gallery />
      <BeforeAfter />
      <Testimonials />
      <Contact />
    </>
  );
}
