import AboutUs from "@/components/sections/about-us/AboutUs";
import Differ from "@/components/sections/differ/Differ";
import Directors from "@/components/sections/directors/Directors";
import Hero from "@/components/sections/hero/Hero";
import OurServices from "@/components/sections/our-services/OurServices";
import TalkToUs from "@/components/sections/talk-to-us/TalkToUs";

export default function Home() {
  return (
    <>
    <Hero/>
    <AboutUs/>
    <OurServices/>
    <Differ/>
    <TalkToUs/>
    <Directors/>
    </>
  );
}
