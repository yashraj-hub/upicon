import React from "react";
import HeroSection from "../../components/HeroSection/HeroSection";
import HeroSectionBackground from "../../assets/Retail/photo.5e3515d8ec727204ff5a.jpg";
import RetailBusinessUnit from "./RetailBusinessUnit";
import RetailImg1 from "../../assets/Retail/23191_up2-3mWkT8.jpeg";
import RetailImg2 from "../../assets/Retail/b5.webp";
import RetailAccordion from "./RetailAccordion";
import Footer from "../../components/Footer/Footer";
import SEO from "../../SEO/SEO"; // ✅ Import your SEO component

export default function Retail() {
  return (
    <>
      {/* ✅ SEO Optimization */}
      <SEO
        title="Retail Business Unit | UP MSME Mart Display Center | UPICON"
        description="Discover how UP Industrial Consultants Limited (UPICON) empowers Uttar Pradesh’s artisans through the UP MSME Mart Display Center — promoting local craftsmanship, social responsibility, and economic empowerment."
        keywords="UP MSME Mart, UPICON retail, artisan empowerment, MSME display center, Uttar Pradesh craftsmen, local artisans UP, retail consultancy UPICON, social responsibility"
        canonical="https://upicon.in/retail"
      />

      {/* Hero Section */}
      <HeroSection
        titleLines={[{ text: "Retail" }]}
        backgroundImage={HeroSectionBackground}
        overlayColor="linear-gradient(267deg, rgba(0, 0, 0, 0.7) 0%, rgba(62, 183, 187, 1) 100%)"
        backgroundPosition="20% 40%"
      />

      {/* Retail Section 1 */}
      <RetailBusinessUnit
        heading="Business Unit"
        subheading="UP MSME Mart Display Center: Empowering Artisans and Uplifting Lives in Uttar Pradesh"
        paragraph="In our relentless pursuit of social responsibility and a commitment to uplifting the financial and socioeconomic status of the talented craftsmen and artisans of Uttar Pradesh, we are proud to announce our partnership with these extraordinary individuals. At UP MSME Mart Display Center, we believe in giving back to society in the most pleasing way possible. With a profound sense of purpose, we have pledged to contribute 50% of our profits from the products sold through our display centers directly to these artisans, craftsmen, and designers."
        image={RetailImg1}
        imageAlt="UP MSME Mart Display Center showcasing Uttar Pradesh artisans' products"
        imageTitle="UP MSME Mart Display Center - Empowering Artisans"
      />

      {/* Retail Section 2 */}
      <RetailBusinessUnit
        heading="Business Unit"
        subheading="UP MSME Mart Display Center: Empowering Artisans and Uplifting Lives in Uttar Pradesh"
        paragraph="In our relentless pursuit of social responsibility and a commitment to uplifting the financial and socioeconomic status of the talented craftsmen and artisans of Uttar Pradesh, we are proud to announce our partnership with these extraordinary individuals. At UP MSME Mart Display Center, we believe in giving back to society in the most pleasing way possible. With a profound sense of purpose, we have pledged to contribute 50% of our profits from the products sold through our display centers directly to these artisans, craftsmen, and designers."
        image={RetailImg2}
        imageAlt="Artisan-made products at UP MSME Mart Display Center"
        imageTitle="UP MSME Mart Display Center - Uttar Pradesh Handicrafts"
        reverse={true}
      />

      {/* Accordion Section */}
      <RetailAccordion />

      <Footer />
    </>
  );
}
