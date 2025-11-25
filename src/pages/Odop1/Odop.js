import React from "react";
import Footer from "../../components/Footer/Footer";
import HeroSection from "../../components/HeroSection/HeroSection";
import HeroSectionBackground from "./189985b86fb073b4f66b0ece600946e8e8fc264a.png";
import Spotlight from "./Spotlight";
import MoreStories from "./MoreStories";

export default function Odop() {
  return (
    <>
      <HeroSection
         titleLines={[
          { text: "ODOP Product of the month" },
        ]}
        backgroundImage={HeroSectionBackground}
        overlayColor="linear-gradient(267deg, rgba(0, 0, 0, 0.7) 0%, rgba(62, 183, 187, 1) 100%)"
         backgroundPosition="20% 100%"          // Works ✅ fine-tuned control

      />
      <Spotlight/>
      <MoreStories/>
      <Footer/>
    </>
  );
}
