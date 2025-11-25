import React, { useRef, useEffect, useState } from "react";
import "./TechnologyInnovation.css";
import HeroSection from "../../components/HeroSection/HeroSection";
import HeroSectionBackground from "../../assets/TechnologyInnovation/01-Projects.8faf49f03536319cebf7.jpeg";
import TechImage from "../../assets/TechnologyInnovation/tech-2.png";
import TechnologyAccordion from "./TechnologyAccordion";
import Footer from "../../components/Footer/Footer";
import SEO from "../../SEO/SEO"; // ✅ SEO component import

export default function TechnologyInnovation() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(sectionRef.current);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* ✅ SEO Section */}
      <SEO
        title="Technology & Innovation | UPICON – Driving Digital Transformation"
        description="Discover how UPICON leads digital transformation through innovation, emerging technologies, and expert-driven IT solutions empowering businesses for a smarter future."
        canonical="https://www.upicon.in/technology-innovation"
        url="https://www.upicon.in/technology-innovation"
        image="https://images.pexels.com/photos/17483868/pexels-photo-17483868.jpeg"
      />

      <HeroSection
        titleLines={[{ text: "Technology & Innovation" }]}
        backgroundImage={
          "https://images.pexels.com/photos/17483868/pexels-photo-17483868.jpeg"
        }
        backgroundPosition="20% 50%"
        overlayColor="linear-gradient(267deg, rgba(0, 0, 0, 0.7) 0%, rgba(62, 183, 187, 1) 100%)"
      />

      <div
        ref={sectionRef}
        className={`tech-section ${visible ? "tech-fade-in" : "tech-fade-out"}`}
      >
        <div className="tech-text">
          <h2 className="tech-heading">Business Unit</h2>
          <div className="tech-underline"></div>
          <h4 className="tech-subheading">
            Digital Transformation Unleashed: Harnessing Emerging Technologies
            with Our Expert Team
          </h4>
          <p className="tech-paragraph">
            In the rapidly evolving digital landscape, technology and innovation
            have become essential for businesses to thrive. Advancements in
            technology have revolutionized the way organizations operate,
            communicate, and deliver value to their customers. At UPICON, we
            recognize the importance of these developments and strive to support
            our clients in achieving digital transformation.
          </p>
          <p className="tech-paragraph">
            Our team is at the forefront of digital innovation, constantly
            exploring emerging technologies and trends to deliver cutting-edge
            solutions. We offer a comprehensive range of digital services,
            including:
          </p>
        </div>

        <div
          className="tech-image"
          style={{ backgroundImage: `url(${TechImage})` }}
        ></div>
      </div>
      <TechnologyAccordion />
      <Footer />
    </>
  );
}
