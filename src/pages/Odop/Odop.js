import React from "react";
import { Helmet } from "react-helmet";
import Footer from "../../components/Footer/Footer";
import HeroSection from "../../components/HeroSection/HeroSection";
import HeroSectionBackground from "./189985b86fb073b4f66b0ece600946e8e8fc264a.png";
import Spotlight from "./Spotlight";
import MoreStories from "./MoreStories";

export default function Odop() {
  return (
    <>
      {/* ✅ SEO Meta Tags */}
      <Helmet>
        <title>ODOP Product of the Month | Success Stories | UPICON</title>
        <meta
          name="description"
          content="The ODOP Product of the Month showcases a unique and iconic product from each district of Uttar Pradesh, reflecting the state’s rich traditions, craftsmanship, and cultural heritage."
        />
        <meta name="keywords" content="ODOP Product of the Month" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="ODOP Product of the Month | Success Stories | UPICON" />
        <meta
          property="og:description"
          content="Discover the ODOP Product of the Month, highlighting Uttar Pradesh’s finest craftsmanship and cultural pride, brought to you by UPICON."
        />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={HeroSectionBackground} />
        <meta property="og:url" content="https://upicon.in/odop" />
        <link rel="canonical" href="https://upicon.in/odop" />
      </Helmet>

      {/* Page Content */}
      <HeroSection
        titleLines={[{ text: "ODOP Product of the month" }]}
        backgroundImage={HeroSectionBackground}
        backgroundPosition="20% 100%" // Works ✅ fine-tuned control
        overlayColor="linear-gradient(267deg, rgba(0, 0, 0, 0.7) 0%, rgba(62, 183, 187, 1) 100%)"
      />
      <Spotlight />
      <MoreStories />
      <Footer />
    </>
  );
}
