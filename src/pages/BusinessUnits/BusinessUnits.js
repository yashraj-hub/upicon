import React from "react";
import { Helmet } from "react-helmet";
import HeroSection from "../../components/HeroSection/HeroSection";
import ConsultancyGroup from "./ConsultancyGroup";
import WorkWith from "./WorkWith";
import Footer from "../../components/Footer/Footer";

export default function BusinessUnits() {
  return (
    <>
      {/* SEO Metadata */}
      <Helmet>
        <title>Business Units | Banking & Financial Services | UPICON</title>
        <meta
          name="description"
          content="Explore UPICON's Business Units including Banking, Finance & Market Research (BFMR) division. We provide consultancy and techno-commercial guidance for various industries."
        />
        <meta
          name="keywords"
          content="UPICON, Business Units, Banking, Finance, Consultancy, Market Research, Experts, Technology Transfer, Rural Projects"
        />
        <meta name="robots" content="index, follow" />

        {/* Open Graph for Social Sharing */}
        <meta property="og:title" content="Business Units - UPICON" />
        <meta
          property="og:description"
          content="Explore UPICON's Business Units including Banking, Finance & Market Research (BFMR) division with expert consultancy services."
        />
        <meta
          property="og:image"
          content="https://images.pexels.com/photos/106152/euro-coins-currency-money-106152.jpeg"
        />
        <meta property="og:url" content="https://yourdomain.com/business-units" />
        <meta name="twitter:card" content="summary_large_image" />

        {/* Structured Data (Organization) */}
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "UP Industrial Consultants Limited",
              "url": "https://yourdomain.com",
              "logo": "https://yourdomain.com/logo.png",
              "sameAs": [
                "https://www.facebook.com/yourpage",
                "https://www.linkedin.com/company/yourcompany"
              ]
            }
          `}
        </script>
      </Helmet>

      {/* Page Content */}
      <HeroSection
        titleLines={[{ text: "Business Units" }]}
        backgroundImage="https://images.pexels.com/photos/106152/euro-coins-currency-money-106152.jpeg"
        overlayColor="linear-gradient(267deg, rgba(0, 0, 0, 0.7) 0%, rgba(62, 183, 187, 1) 100%)"
        backgroundPosition="20% 50%"
      />

      <ConsultancyGroup />
      <WorkWith />
      <Footer />
    </>
  );
}
