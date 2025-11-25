import React from "react";
import "./Consultancy.css";
import HeroSection from "../../components/HeroSection/HeroSection";
import HeroSectionBackground from "../../assets/Consultancy/pngtree.544ebc2f81b1a8cf7f0b.jpg";
import consultancyImg from "../../assets/Consultancy/gropcons.png";
import ConsultancyCard from "./ConsultancyCard";
import Footer from "../../components/Footer/Footer";
import SEO from "../../SEO/SEO"; // ✅ Import SEO component

const Consultancy = () => {
  return (
    <>
      {/* ✅ SEO Optimization */}
      <SEO
        title="Consultancy Group | UP Industrial Consultants Limited (UPICON)"
        description="Discover UP Industrial Consultants Limited's Consultancy Group — offering innovative, technology-driven consulting in blockchain, drone survey, project management, tendering, safety audits, and PMA services."
        keywords="UPICON consultancy, blockchain consulting, drone survey UP, tendering process, project management, PMA, safety audit, industrial consultancy Uttar Pradesh"
        canonical="https://upicon.in/consultancy"
      />

      <HeroSection
        titleLines={[{ text: "About UP Industrial Consultants Limited" }]}
        backgroundImage={HeroSectionBackground}
        overlayColor="linear-gradient(267deg, rgba(0, 0, 0, 0.7) 0%, rgba(62, 183, 187, 1) 100%)"
        backgroundPosition="20% 35%"
      />

      <section className="consultancy-section">
        <div className="consultancy-container">
          {/* Left Side Text */}
          <div
            className="consultancy-text fade-in"
            style={{ animationDelay: "0s" }}
          >
            <p className="consultancy-heading">Business Unit</p>
            <h2 className="consultancy-subheading">Consultancy Group</h2>

            <p
              className="consultancy-paragraph fade-in"
              style={{ animationDelay: "0.2s" }}
            >
              U.P. Industrial Consultants Limited, popularly known by its
              acronym UPICON, is a premier consultancy organization with its
              headquarters in Kanpur, a leading industrial city of Uttar Pradesh
              in North India. UPICON was established in 1974 by the Govt. of
              U.P. and later restructured in 1976 by the apex financial
              institutions of the country, including Industrial Development Bank
              of India (IDBI).
            </p>

            <p
              className="consultancy-paragraph fade-in"
              style={{ animationDelay: "0.4s" }}
            >
              UPICON now provides a new-age consultancy service focused on
              impact generation through domain expertise, modern technologies
              like Data Analytics, Artificial Intelligence, and IoT, and a
              strong on-ground presence that enables unique data collection and
              real-time decision-making.
            </p>

            <p
              className="consultancy-paragraph fade-in"
              style={{ animationDelay: "0.6s" }}
            >
              Consultancy today has evolved into a personalized, tech-driven
              process pioneered by UPICON — creating customized solutions,
              controlled through digital innovation, and improved continuously
              through measurable feedback and performance outcomes.
            </p>
          </div>

          {/* Right Side Image */}
          <div
            className="consultancy-image-container fade-in"
            style={{ animationDelay: "0.8s" }}
          >
            <img
              src={consultancyImg}
              alt="UPICON Consultancy Group team working on industrial projects"
              className="consultancy-image"
              title="UPICON Consultancy Group"
            />
          </div>
        </div>
      </section>

      <ConsultancyCard />
      <Footer />
    </>
  );
};

export default Consultancy;
