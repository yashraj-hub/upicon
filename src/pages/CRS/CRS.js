import React, { useEffect } from "react";
import HeroSection from "../../components/HeroSection/HeroSection";
import HeroSectionBackground from "../../assets/CRS/imgefaa8eeb230a61c5cbcb.jpg";
import Image1 from "../../assets/CRS/awareness.jpg";
import Image2 from "../../assets/CRS/t3.webp";
import "./CRS.css";
import Footer from "../../components/Footer/Footer";
import SEO from "../../SEO/SEO";

export default function CRS() {
  useEffect(() => {
    const sections = document.querySelectorAll(".fifty-fifty");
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

    sections.forEach((section) => {
      section.classList.add("fade-in");
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* ✅ SEO Meta Tags */}
      <SEO
        title="CSR Training | UPICON - Building Sustainable & Ethical Business Practices"
        description="UPICON’s CSR Training Program empowers businesses to adopt sustainable practices, ethical operations, and community-focused initiatives. Learn how UPICON integrates corporate social responsibility into its core operations for a sustainable future."
        keywords="CSR training, sustainable business, ethical operations, UPICON CSR, corporate social responsibility, sustainability training, social responsibility, environmental practices, UPICON"
        author="UPICON"
        ogTitle="CSR Training by UPICON - Building Sustainable and Ethical Businesses"
        ogDescription="Discover UPICON’s CSR training initiatives that promote sustainability, ethical leadership, and community impact across India."
        ogImage={HeroSectionBackground}
        ogUrl="https://upicon.in/csr-training"
      />

      <HeroSection
        titleLines={[{ text: "CSR Training" }]}
        backgroundImage={HeroSectionBackground}
        overlayColor="linear-gradient(267deg, rgba(0, 0, 0, 0.7) 0%, rgba(62, 183, 187, 1) 100%)"
        backgroundPosition="20% 55%"
      />

      {/* First Section */}
      <div className="fifty-fifty">
        <div className="text">
          <h2>Business Unit</h2>
          <div className="contact-left-underline"></div>
          <h4>CSR Training: Building Sustainable Practices</h4>
          <p>
            Sustainable business practices and CSR initiatives have gained
            prominence in recent years, driven by growing concerns about
            environmental degradation, social inequality, and ethical issues.
            UPICON recognizes the importance of addressing these challenges and
            strives to integrate sustainability and social responsibility into
            its core operations.
          </p>
          <p>
            One of the critical components of UPICON’s CSR training program is
            sustainability. The company acknowledges its responsibility to
            operate in an environmentally sustainable manner. This involves
            taking steps to minimize its carbon footprint, utilizing sustainable
            materials, and implementing waste reduction strategies.
          </p>
          <p>
            Operating ethically and with integrity is another crucial aspect of
            UPICON’s CSR training program. The company understands its duty to
            comply with laws and regulations, ensuring that its business
            practices align with legal frameworks and ethical standards. UPICON
            maintains transparency in its operations, ensuring that stakeholders
            have access to accurate and reliable information about its
            activities.
          </p>
        </div>
        <div className="image">
          <img src={Image2} alt="CSR Training Overview" />
        </div>
      </div>

      {/* Second Section - Reversed */}
      <div className="fifty-fifty reverse">
        <div className="text">
          <h2>Business Unit</h2>
          <div className="contact-left-underline"></div>
          <h4>Beyond Profit: UPICON's Path to Ethical Success</h4>
          <p>
            UPICON recognizes its responsibility to create a positive impact on
            society. The company actively engages in initiatives that support
            local communities, promote diversity and inclusivity, and contribute
            to philanthropic causes. By leveraging its resources and influence,
            UPICON aims to address social issues and make a meaningful
            difference.
          </p>
          <p>
            While implementing sustainable business practices and CSR initiatives
            may present challenges, UPICON addresses them through leadership
            commitment, employee education and training, resource allocation,
            and monitoring and measuring impact. These proactive measures ensure
            that UPICON continues to make progress in its sustainability
            journey.
          </p>
          <p>
            In a world where sustainability and social responsibility are
            increasingly important, UPICON stands as a beacon of change,
            inspiring other businesses to adopt sustainable practices and
            contribute to a more sustainable future.
          </p>
        </div>
        <div className="image">
          <img src={Image1} alt="Advanced CSR Initiatives" />
        </div>
      </div>

      <Footer />
    </>
  );
}
