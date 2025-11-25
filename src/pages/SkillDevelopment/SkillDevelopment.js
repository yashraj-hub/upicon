import React, { useEffect } from "react";
import HeroSection from "../../components/HeroSection/HeroSection";
import HeroSectionBackground from "../../assets/SkillDevelopment/skilldevelopment.b8b75a7cc7e2487ad4d1.jpg";
import Footer from "../../components/Footer/Footer";
import img1 from "../../assets/SkillDevelopment/Frame1.png";
import img2 from "../../assets/SkillDevelopment/frame2.png";
import img3 from "../../assets/SkillDevelopment/frame3.png";
import SkillDevDetails from "./SkillDevDetails";
import SEO from "../../SEO/SEO";
import "./SkillDevelopment.css";

export default function SkillDevelopment() {
  useEffect(() => {
    const fadeEls = document.querySelectorAll(".fade-in-on-scroll");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    fadeEls.forEach((el) => observer.observe(el));
  }, []);

  return (
    <>
      {/* ✅ SEO Meta Data */}
      <SEO
        title="Training & Skill Development | UPICON - Empowering Entrepreneurs"
        description="UPICON’s Skill Development division conducts specialized training for entrepreneurs, executives, and workers across Uttar Pradesh under government and institutional initiatives. Empowering individuals through practical skill enhancement and live training programs."
        keywords="UPICON skill development, entrepreneur training, business skill programs, MEGSAT scheme, UP MSME Mart, live training, skill enhancement, Uttar Pradesh, training programs"
        author="UPICON"
        ogTitle="UPICON Training & Skill Development"
        ogDescription="Empowering entrepreneurs and professionals through live skill development programs across Uttar Pradesh under government and institutional initiatives."
        ogImage={HeroSectionBackground}
        ogUrl="https://upicon.in/skill-development"
      />

      <HeroSection
        titleLines={[{ text: "Training & Skill Development" }]}
        backgroundImage={HeroSectionBackground}
        overlayColor="linear-gradient(267deg, rgba(0, 0, 0, 0.7) 0%, rgba(62, 183, 187, 1) 100%)"
        backgroundPosition="20% 0%"
      />

      {/* ========= FIRST SECTION ========= */}
      <section className="skilldevelopment-section fade-in-on-scroll">
        <div className="container">
          <h2 className="section-heading fade-in-on-scroll">Business Unit</h2>
          <div className="underline fade-in-on-scroll"></div>
          <h3 className="section-subheadline fade-in-on-scroll">
            Training Domain
          </h3>
          <p className="section-para fade-in-on-scroll">
            This division looks after the training needs of entrepreneurs and
            executives throughout the State. A large number of specially
            designed programmes are being conducted at the instance of
            government departments, financial institutions and commercial banks
            etc. with a view to motivate and improve the latent talent of
            potential entrepreneurs. Special training programmes are organized
            for the managers, entrepreneurs and workers as per the need of the
            client. UPICON is conducting a number of practical training
            programmes under MEGSAT (Mass Employment Generation through Science
            and Technology) Scheme of the Government of India.
          </p>

          <div className="skill-img-row fade-in-on-scroll">
            <img src={img1} alt="Skill training" className="skill-img" />
            <img src={img2} alt="Workshop" className="skill-img" />
            <img src={img3} alt="Team learning" className="skill-img" />
          </div>
        </div>
      </section>

      <SkillDevDetails />
      <Footer />
    </>
  );
}
