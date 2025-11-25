import React from "react";
import Footer from "../../components/Footer/Footer";
import HeroSection from "../../components/HeroSection/HeroSection";
import HeroSectionBackground from "./189985b86fb073b4f66b0ece600946e8e8fc264a.png";
import Spotlight from "./Spotlight";
import MoreStories from "./MoreStories";
import SEO from "../../SEO/SEO"; // ✅ Import your SEO component

export default function Karigar() {
  return (
    <>
      {/* ✅ SEO Optimization */}
      <SEO
        title="UP Ke Karigar | Inspiring Success Stories of Uttar Pradesh Artisans"
        description="Explore the inspiring journey of Nikki from Banda, Uttar Pradesh – a skilled artisan who turned her sewing passion into a successful self-employment story with support from UPICON and the Government of Uttar Pradesh."
        keywords="UP Ke Karigar, Uttar Pradesh Artisans, UPICON, Nikki Banda, Success Stories, Handicrafts, Sewing, Stitching, Self Employment, Women Empowerment, Karigar UP"
        canonicalUrl="https://www.upicon.in/karigar"
        ogTitle="UP Ke Karigar - Success Stories of Uttar Pradesh’s Skilled Artisans"
        ogDescription="Meet Nikki from Banda, Uttar Pradesh, who transformed her sewing passion into a business and empowered other women artisans with UPICON’s support."
        ogImage={HeroSectionBackground}
      />

      <HeroSection
        titleLines={[{ text: "UP Ke Karigar" }]}
        backgroundImage={HeroSectionBackground}
        overlayColor="linear-gradient(267deg, rgba(0, 0, 0, 0.7) 0%, rgba(62, 183, 187, 1) 100%)"
        backgroundPosition="20% 100%"
      />

      <Spotlight />
      <MoreStories />
      <Footer />
    </>
  );
}
