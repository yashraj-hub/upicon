import React, { useEffect } from "react";
import HeroSection from "../../components/HeroSection/HeroSection";
import HeroSectionBackground from "../../assets/Empowerment/business-men.90c7b091a0b2d0f99fd4.jpg";
import WorkforceImage from "../../assets/Empowerment/group.png";
import "./Empowerment.css";
import EmpowermentSec2 from "./EmpowermentSec2";
import Footer from "../../components/Footer/Footer";
import SEO from "../../SEO/SEO"; // ✅ Import SEO component

export default function Empowerment() {
  useEffect(() => {
    const elements = document.querySelectorAll(".fade-in");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.2 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* ✅ SEO Section */}
      <SEO
        title="Workforce Empowerment | UPICON – Skill Development & Awareness Programs"
        description="UPICON drives workforce empowerment through skill development, awareness programs, and training initiatives that strengthen individuals, entrepreneurs, and organizations for sustainable growth."
        canonical="https://www.upicon.in/workforce-empowerment"
        url="https://www.upicon.in/workforce-empowerment"
        image="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg"
      />

      <HeroSection
        titleLines={[{ text: "Workforce Empowerment" }]}
        backgroundImage={
          "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg"
        }
        backgroundPosition="20% 50%"
        overlayColor="linear-gradient(267deg, rgba(0, 0, 0, 0.7) 0%, rgba(62, 183, 187, 1) 100%)"
      />

      {/* ===== Workforce Empowerment Section ===== */}
      <section className="empowerment-section fade-in">
        <div className="empowerment-container">
          <h2 className="empowerment-heading">Business Unit</h2>
          <div className="empowerment-underline"></div>
          <h3 className="empowerment-subheading">Workforce Empowerment</h3>
          <p className="empowerment-text">
            In today’s fast-paced and competitive world, empowering the
            workforce is crucial for sustainable development. UPICON firmly
            believes that by equipping individuals with the right knowledge and
            skills, they can make a significant impact in their respective
            fields. To achieve this goal, UPICON has implemented a comprehensive
            strategy that encompasses various initiatives aimed at fostering
            reliance and self-sufficiency among different groups within the
            community.
          </p>
          <p className="empowerment-text">
            UPICON’s approach to workforce empowerment involves the
            implementation of targeted awareness programs and skill development
            initiatives. These programs are designed to educate and empower
            different groups, including youth, entrepreneurs, personnel, women,
            and organizations.
          </p>
        </div>
      </section>

      {/* ===== 50-50 Layout Section ===== */}
      <section className="fifty-fifty-section fade-in">
        <div className="fifty-fifty-container">
          <div className="fifty-fifty-text">
            <p className="fifty-fifty-paragraph">
              UPICON understands the importance of creating awareness among the
              target groups. By conducting awareness programs, they strive to
              inform individuals about the opportunities available to them and
              the resources at their disposal. These programs play a crucial
              role in motivating and inspiring the workforce to take charge of
              their personal and professional development.
            </p>
            <p className="fifty-fifty-paragraph">
              UPICON organizes skill development programs across various trades,
              providing individuals with the opportunity to acquire new skills
              or enhance their existing ones. These programs cover a wide range
              of disciplines, including technical and vocational training,
              entrepreneurship, leadership, and more. By focusing on skill
              development, UPICON ensures that the workforce is equipped with
              the necessary competencies to contribute effectively to the
              development process.
            </p>
          </div>
          <div className="fifty-fifty-image">
            <img src={WorkforceImage} alt="Workforce Empowerment" />
          </div>
        </div>
      </section>

      <div className="fade-in">
        <EmpowermentSec2 />
      </div>

      <div className="fade-in">
        <Footer />
      </div>
    </>
  );
}
