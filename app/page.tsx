import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Impact } from "@/components/sections/impact";
import { Experience } from "@/components/sections/experience";
import { Skills } from "@/components/sections/skills";
import { FeaturedWork } from "@/components/sections/featured-work";
import { Education } from "@/components/sections/education";
import { Leadership } from "@/components/sections/leadership";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/layout/footer";

export default function Page() {
  return (
    <>
      <Hero />
      <About />
      <Impact />
      <Experience />
      <Skills />
      <FeaturedWork />
      <Education />
      <Leadership />
      <Contact />
      <Footer />
    </>
  );
}
