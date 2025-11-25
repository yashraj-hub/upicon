import React from "react";
import HeroSection from "../../components/HeroSection/HeroSection";
import HeroSectionBackground from "../../assets/web2-e-riska-1.jpg";
import NRCUPICLPDF from "../../assets/UPICON-2023-24-(SFS)-Mgt.pdf";
import HomeSideButtons from "../../components/HomeScreenSideBtn/HomeScreenSideBtn";
import SliderSection from "../../components/HomeSlider/SliderSection";
import "./Home.css";
import CounterSection from "./CounterSection";
import YearsSection from "./YearsSection";
import Initiatives from "./Initiatives";
import News from "./News";
import Footer from "../../components/Footer/Footer";
import DynamicPop from "../../components/DynamicPopup/DynamicPop";
import SEO from "../../SEO/SEO"; // <-- IMPORTANT

export default function Home() {
  return (
    <>
      <SEO
        title="UP Industrial Consultants Limited (UPICON) — Empowering MSMEs in Uttar Pradesh for 50+ Years"
        description="UPICON, under the Department of MSME & Export Promotion, Govt. of Uttar Pradesh, has been transforming MSME growth for over 50 years through consultancy, skill development, ODOP support, RAMP, incubation, training, and industrial empowerment."
        keywords="UPICON, UP Industrial Consultants, MSME, ODOP, RAMP, Uttar Pradesh, Industrial Consultancy, Skill Development, Entrepreneurship, Training, Government of Uttar Pradesh"
        canonical="https://upicon.in/"
        url="https://upicon.in/"
        image="https://upicon.in/og-image.jpg"
        type="website"
        schema={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "UP Industrial Consultants Limited",
          alternateName: "UPICON",
          url: "https://upicon.in/",
          logo: "https://upicon.in/logo.png",
          image: "https://upicon.in/og-image.jpg",
          description:
            "UPICON empowers MSMEs, entrepreneurs and industries across Uttar Pradesh through consultancy, training, project execution, and world-bank funded initiatives.",
          foundingDate: "1974",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Lucknow, Uttar Pradesh",
            addressLocality: "Lucknow",
            addressRegion: "UP",
            postalCode: "226010",
            addressCountry: "India"
          },
          sameAs: [
            "https://www.facebook.com/upicon",
            "https://www.linkedin.com/company/upicon",
            "https://www.youtube.com/@upicon",
          ],
        }}
      />

      {/* <DynamicPop /> */}
      <HomeSideButtons />

      <HeroSection
        titleLines={[
          { text: "UP Industrial Consultants Limited" },
          {
            text: "Under the aegis of Department of MSME & Export Promotion, Govt of Uttar Pradesh",
          },
          { text: "ADVANCING ON THE PATH OF PROGRESS" },
          {
            text: "Established by Government of UP, SIDBI, IFCI & Nationalized Bank in 1974",
          },
        ]}
        buttonText="CAG REPORT"
        buttonLink={NRCUPICLPDF}
        backgroundImage={HeroSectionBackground}
        overlayColor="linear-gradient(267deg, rgba(0, 0, 0, 0.77) 0%, rgba(62, 183, 187, 1) 100%)"
        backgroundPosition="20% 0%"
      />

      <SliderSection />
      <CounterSection />
      <YearsSection />
      <Initiatives />
      <News />

      <Footer />
    </>
  );
}
