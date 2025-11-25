import React from "react";
import { motion } from "framer-motion";
import AboutHeading from "./AboutHeading";
import "./UPICONMSME.css";
import bgImage from "../../assets/reserch.png"; // light background image
import { text } from "@fortawesome/fontawesome-svg-core";

const UPICONMSME = () => {
  const cards = [
    {
      heading: "Technology Upgradation",
      text: "We assist MSMEs and established small businesses in adopting modern technologies to enhance productivity, improve product quality, and reduce costs. To help them make their small businesses sustainable and high-tech, we facilitate MSMEs with ESG, RAMP, and other training for upgrading technology, empowering and transforming the entire small business ecosystem.",
    },
    {
      heading: "Market Access",
      text: "We help small business owners participate in local trade fairs, exhibitions, and buyer-seller meets. We arrange workshops under various schemes with experts covering financial assistance policies, guides on how to start the investment process, how to upgrade their manufacturing units, and more. Besides, we also provide MSMEs and new small businesses with opportunities to expand their market reach.",
    },
    {
      heading: "Financial Assistance",
      text: "We collaborate with various financial institutions, including SBI, PNB, SIDBI, Union Bank, UCO, and several government financial organizations along with other banks. Our primary goal in these collaborations is to help MSMEs and aspiring business owners gain easy access to credit and other financial services at competitive rates. Also, we assist them in obtaining government-provided financial aid.",
    },
    {
      heading: "Infrastructure Development",
      text: "We advocate for the development of world-class infrastructure, including industrial parks and communication systems (Bihar Elder Line Call Center, RAMP call Centre for MSMEs), to support MSME growth and facilitate the establishment of new businesses.",
    },
  ];

  const fadeUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 },
  };

  return (
    <section className="upiconmsme-section">
      <div className="upiconmsme-overlay">
        <div className="upiconmsme-container">
          {/* First AboutHeading */}
          <motion.div {...fadeUp}>
            <AboutHeading
              heading="UPICON and MSME’s"
              subheading="UPICON’s Initiatives to Empower MSMEs"
              paragraph="In addition to our role in executing government programs, UPICON is actively involved in several other initiatives to empower MSMEs and foster entrepreneurship in Uttar Pradesh. These include:"
            />
          </motion.div>

          {/* Cards */}
          <motion.div
            className="upiconmsme-cards"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            transition={{ staggerChildren: 0.2 }}
          >
            {cards.map((card, index) => (
              <motion.div
                key={index}
                className="upiconmsme-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <h3>{card.heading}</h3>
                <p>{card.text}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Paragraph */}
          <motion.p {...fadeUp} className="upiconmsme-paragraph">
            Uttar Pradesh is emerging as an attractive investment destination
            with a proactive government and a business-friendly environment. We
            are confident that the state's MSME sector, including its diverse
            community consisting of artisans and entrepreneurs, will continue to
            thrive, contributing significantly to the overall economic
            development of Uttar Pradesh and the nation. At UPICON, we are proud
            to be a part of this journey, empowering MSMEs, artisans, and
            entrepreneurs to achieve their full potential and build a prosperous
            future for Uttar Pradesh.
          </motion.p>

          {/* AboutHeading called 3 more times */}
          <motion.div
            className="upiconmsme-subheadings"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            transition={{ staggerChildren: 0.2 }}
          >
            <motion.div {...fadeUp}>
              <AboutHeading
                heading="UPICON History"
                subheading="UPICON’s Local History"
                paragraph="With a legacy dating back to 1974, we began with the vision of supporting and empowering entrepreneurs across Uttar Pradesh. Over the years, we have established a rich history of advancing entrepreneurship, promoting skill development, and ensuring financial stability by assisting individuals in obtaining financial aid. This was all possible throughout these years only when we evolved and adopted new technology, IOT, AI, and many revolutionary processes. UPICON's consultancy and innovation-driven solutions have changed the small business ecosystem of Uttar Pradesh with its commitment to evolution and adaptability."
              />
            </motion.div>
            <motion.div {...fadeUp}>
              <AboutHeading
                heading="UPICON Offices"
                subheading="Offices That Have Grown Over Time"
                paragraph="We started with our headquarters in Kanpur; now, we have expanded to five more branches, totalling six offices across the country, including Lucknow, Bhopal, Prayagraj, Patna, and Noida. This strategic positioning allows us to serve the industrial sector's diverse needs effectively. UPICON's evolution reflects our commitment to adapting and expanding our services to help the industrial landscape and entrepreneurship graph grow."
              />
            </motion.div>
            <motion.div {...fadeUp}>
              <AboutHeading
                heading="Problem Solving"
                subheading="What Problems Can UPICON Solve?"
                paragraph="The vision of UPICON is to address the challenges of rural development and promote entrepreneurship across Uttar Pradesh and, eventually Pan India. The Mission of UPICON is to provide consultancy to micro, small, and medium enterprises (MSMEs) while building and promoting a micro-business ecosystem. We are able to achieve this by facilitating skills training and development under various government programs, ensuring banking inclusion, enhancing workforce development, implementing social welfare projects, empowering women, ensuring safety and auditing, acquiring innovation, and adopting technology to secure prosperity."
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default UPICONMSME;
