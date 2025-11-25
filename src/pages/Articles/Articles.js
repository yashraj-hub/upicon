import React from "react";
import "./Articles.css";
import HeroSection from "../../components/HeroSection/HeroSection";
import HeroSectionBackground from "../../assets/articles/articalrearch.png";
import ArticleNewsResearch from "./ArticleNewsResearch";
import Footer from "../../components/Footer/Footer";
import SEO from "../../SEO/SEO"; // ✅ Added SEO component

export default function Articles() {
  // ✅ SEO metadata for Articles Page
  const pageTitle =
    "Articles & Research Papers | UP Industrial Consultants Limited (UPICON)";
  const description =
    "Explore insightful articles, research papers, and industry news from UP Industrial Consultants Limited (UPICON). Stay updated with the latest developments, innovations, and growth initiatives across MSME, industrial, and policy sectors.";
  const canonical = "https://www.upicon.in/articles";
  const ogImage = "https://www.upicon.in/assets/upicon-articles-og.jpg";
  const pageUrl = canonical;

  return (
    <>
      {/* ✅ SEO Setup */}
      <SEO
        title={pageTitle}
        description={description}
        canonical={canonical}
        image={ogImage}
        url={pageUrl}
      />

      {/* ✅ Hero Section */}
      <HeroSection
        titleLines={[{ text: "Articles & Research Papers" }]}
        backgroundImage={
          "https://images.pexels.com/photos/159751/book-address-book-learning-learn-159751.jpeg"
        }
        backgroundPosition="20% 20%"
        overlayColor="linear-gradient(267deg, rgba(0, 0, 0, 0.7) 0%, rgba(62,183,187,1) 100%)"
      />

      {/* ✅ Articles Content */}
      <ArticleNewsResearch />

      <Footer />
    </>
  );
}
