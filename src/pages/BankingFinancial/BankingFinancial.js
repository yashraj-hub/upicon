import React, { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import HeroSection from "../../components/HeroSection/HeroSection";
import HeroSectionBackground from "../../assets/BankingFinancial/banking.d583658647165c391433.jpg";
import "./BankingFinancial.css";
import bankImg1 from "../../assets/BankingFinancial/fin.png";
import bankImg2 from "../../assets/BankingFinancial/FinancialInclusion.jpg";
import Footer from "../../components/Footer/Footer";
import SEO from "../../SEO/SEO";

const BankingFinancial = () => {
  const [assignmentCount, setAssignmentCount] = useState(0);
  const [startCount, setStartCount] = useState(false);
  const textRef1 = useRef(null);
  const textRef2 = useRef(null);

  const fadeIn = (delay = 0) => ({
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay } },
  });

  useEffect(() => {
    if (!startCount) return;
    const target = 2000;
    const interval = setInterval(() => {
      setAssignmentCount((prev) => {
        if (prev < target) return prev + 20;
        clearInterval(interval);
        return target;
      });
    }, 20);
    return () => clearInterval(interval);
  }, [startCount]);

  return (
    <>
      {/* ✅ SEO Meta Tags */}
      <SEO
        title="Banking & Financial Inclusion | UPICON - Empowering India through Digital Finance"
        description="UPICON drives financial inclusion by providing banking access to unbanked populations, empowering women entrepreneurs, and fostering economic growth through innovative financial solutions and partnerships with major PSUs."
        keywords="UPICON banking, financial inclusion, BC Sakhi, digital finance, financial literacy, rural banking, PSU partnerships, women empowerment, UPICON financial services"
        author="UPICON"
        ogTitle="Banking & Financial Inclusion | UPICON"
        ogDescription="Discover how UPICON bridges financial gaps through inclusive banking services, empowering communities across India with digital finance access."
        ogImage={HeroSectionBackground}
        ogUrl="https://upicon.in/banking-financial-inclusion"
      />

      <HeroSection
        titleLines={[{ text: "Banking & Financial Inclusion" }]}
        overlayColor="linear-gradient(267deg, rgba(0, 0, 0, 0.7) 0%, rgba(62, 183, 187, 1) 100%)"
        backgroundPosition="20% 55%"
        backgroundImage={
          "https://images.pexels.com/photos/106152/euro-coins-currency-money-106152.jpeg"
        }
      />

      <section className="banking-financial-section">
        {/* First Section */}
        <div className="banking-financial-container">
          <motion.div
            className="bf-left"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn(0)}
            ref={textRef1}
            onAnimationComplete={() => setStartCount(true)}
          >
            <h2 className="bf-heading">Banking & Financial</h2>
            <div className="bf-heading-underline"></div>
            <h3 className="bf-subheading">Financial Inclusion</h3>
            <p className="bf-paragraph">
              Financial inclusion lies at the heart of UPICON’s mission. Our
              innovative banking services have empowered marginalized
              populations, providing them with equal opportunities to access
              financial resources. Citizens who were previously excluded from
              the traditional banking system now have the means to participate
              actively in the financial ecosystem. This newfound accessibility
              to banking services has paved the way for greater financial
              literacy, savings, and investment opportunities.
              <br />
              <br />
              UPICON’s services have brought convenience and flexibility to the
              lives of individuals who may have previously faced challenges in
              accessing and managing their finances.
              <br />
              <br />
              The impact of UPICON’s banking services extends beyond individual
              empowerment. By enabling financial inclusion, UPICON has
              contributed significantly to the overall economic growth and
              stability of the country. As more individuals gain access to
              banking services, they become active participants in economic
              activities, such as entrepreneurship, investment, and consumption.
            </p>
            <div className="bf-counter">
              <h3>{assignmentCount}+</h3>
              <p>Assignments</p>
            </div>
          </motion.div>

          <motion.div
            className="bf-right"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn(0.3)}
            style={{ height: textRef1.current?.offsetHeight || "auto" }}
          >
            <img src={bankImg1} alt="UPICON Banking and Financial Inclusion" />
          </motion.div>
        </div>

        <br />
        <br />

        {/* Second Section */}
        <div className="banking-financial-container">
          <motion.div
            className="bf-right"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn(0.6)}
            style={{ height: textRef2.current?.offsetHeight || "auto" }}
          >
            <img src={bankImg2} alt="UPICON Financial Inclusion Initiative" />
          </motion.div>

          <motion.div
            className="bf-left"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn(0.9)}
            ref={textRef2}
          >
            <h2 className="bf-heading">Our Financial Expertise</h2>
            <div className="bf-heading-underline"></div>
            <h3 className="bf-subheading">Financial Inclusion</h3>
            <p className="bf-paragraph">
              As part of Financial Inclusion, UPICON actively works with Major
              PSUs and Regional Rural Banks having presence in 16 States across
              India with over 2300 BC Agents (Business Correspondent Agents)
              providing essential banking services in unbanked areas.
              <br />
              <br />
              We also empower women entrepreneurs through our “BC Sakhi” program
              in Sultanpur district, in collaboration with the Bank of Baroda.
              This initiative strengthens women’s livelihoods and enhances their
              financial independence, enabling them to support their families
              and contribute to society.
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default BankingFinancial;
