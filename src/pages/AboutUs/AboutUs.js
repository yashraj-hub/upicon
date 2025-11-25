import React, { Suspense } from "react";
import HeroSection from "../../components/HeroSection/HeroSection";
import HeroSectionBackground from "../../assets/aboutupdated.e0e15d10aa6b8d5dffa5.jpeg";
import Footer from "../../components/Footer/Footer";
import SEO from "../../SEO/SEO"; // Ensure this component uses react-helmet

// Lazy-loaded sections for code-splitting (better performance)
const AboutOverview = React.lazy(() => import("./AboutOverview"));
const UPICONEmpowering = React.lazy(() => import("./UPICONEmpowering"));
const UPICONMSME = React.lazy(() => import("./UPICONMSME"));
const AboutProjectPlanning = React.lazy(() => import("./AboutProjectPlanning"));

export default function AboutUs() {
  const pageTitle = "About | UP Industrial Consultants Limited (UPICON)";
  const description =
    "UPICON — empowering MSMEs in Uttar Pradesh through consultancy, training, technology, and financial inclusion. Learn about our mission to drive innovation and entrepreneurship.";
  const canonical = "https://www.upicon.in/about"; // Update this to your actual live URL
  const ogImage = "https://www.upicon.in/assets/about-og.jpg"; // Replace with your optimized OG image path

  return (
    <>
      {/* ✅ SEO Setup */}
      <SEO
        title={pageTitle}
        description={description}
        canonical={canonical}
        image={ogImage}
        url={canonical}
      />

      {/* ✅ Hero Section with optimized background */}
      <HeroSection
        titleLines={[{ text: "About UP Industrial Consultants Limited" }]}
        backgroundImage={HeroSectionBackground}
        overlayColor="linear-gradient(267deg, rgba(0,0,0,0.7) 0%, rgba(62,183,187,1) 100%)"
        backgroundPosition="20% 50%"
      />

      {/* ✅ Lazy load content for better page speed */}
      <Suspense
        fallback={
          <div
            style={{
              minHeight: "200px",
              padding: "40px",
              textAlign: "center",
              color: "#555",
            }}
          >
            Loading content…
          </div>
        }
      >
        <main>
          <AboutOverview />
          <UPICONEmpowering />
          <UPICONMSME />
          <AboutProjectPlanning />
        </main>
      </Suspense>

      <Footer />
    </>
  );
}
