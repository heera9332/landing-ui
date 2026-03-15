
import Projects from "@/components/projects";
import ScrollShowcase from "@/components/show-case";
import LogoCloud from "@/components/logo-cloud";
import OurProcess from "@/components/our-process";
import Footer from "@/components/footer";
import { HeroParallax } from "@/components/ui/hero-parallax";
import { HomePageJsonLd } from "@/components/seo-json-ld";

export default function Home() {
  return (
    <>
      <HomePageJsonLd />
      <HeroParallax products={[
        {
          title: "Business Website",
          link: "https://atlastudios.com/",
          thumbnail: "https://zoro-dev.com/images/slider-project-4.png",
        },
        {
          title: "WordPress Ecommerce",
          link: "http://edevhindi.com/shop",
          thumbnail: "/images/image.png",
        },
        {
          title: "WordPress CMS",
          link: "http://edevhindi.com/",
          thumbnail: "https://zoro-dev.com/images/slider-project-3.png",
        },
        {
          title: "NextJS Portfolio",
          link: "https://portfolio-2-0-theta-topaz.vercel.app/",
          thumbnail: "https://zoro-dev.com/images/slider-project-2.png",
        },
        {
          title: "Business Website",
          link: "#",
          thumbnail: "https://zoro-dev.com/images/slider-project-1.png",
        },
        {
          title: "Business Website",
          link: "#",
          thumbnail: "https://zoro-dev.com/images/slider-project-1.png",
        },
        {
          title: "WordPress Ecommerce",
          link: "http://edevhindi.com/shop",
          thumbnail: "/landing-ui/images/hero.png",
        },
        {
          title: "WordPress CMS",
          link: "http://edevhindi.com/",
          thumbnail: "https://zoro-dev.com/images/slider-project-3.png",
        },
        {
          title: "NextJS Portfolio",
          link: "https://portfolio-2-0-theta-topaz.vercel.app/",
          thumbnail: "https://zoro-dev.com/images/slider-project-2.png",
        },
      ]} />
      <Projects />
      <ScrollShowcase />
      <OurProcess />
      <LogoCloud />
      <Footer />
    </>
  );
}
