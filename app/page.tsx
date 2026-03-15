import Hero from "@/components/hero";
import Projects from "@/components/projects";
import ScrollShowcase from "@/components/show-case";
import LogoCloud from "@/components/logo-cloud";
import OurProcess from "@/components/our-process";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <>
    <Hero/>
    <Projects/>
    <ScrollShowcase />
    <OurProcess/>
    <LogoCloud/>
    <Footer/>
    </>
  );
}
