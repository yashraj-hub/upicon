import React, { useState } from "react";
import { motion } from "framer-motion";
import "./RetailAccordion.css";

// Accordion data
const accordionDataTop = [
  {
    title: "Data Analysis and Insights",
    content:
      "Data is the fuel that powers the digital world. Our experts excel in gathering, analyzing, and interpreting data to extract meaningful insights. By leveraging advanced analytics techniques, we help our clients uncover hidden patterns, identify trends, and make data-driven decisions.",
  },
  {
    title: "Digital Marketing Strategies",
    content:
      "Our team specializes in developing customized marketing campaigns that leverage various channels, such as social media, search engine optimization (SEO), content marketing, and email marketing. We ensure that our clients’ brand messages are delivered to the right people at the right time.",
  },
  {
    title: "Cloud Computing and Infrastructure",
    content:
      "Cloud computing has revolutionized the way businesses store, process, and access data. Our experts assist our clients in migrating their operations to the cloud, enabling them to leverage scalable and cost-effective infrastructure.",
  },
  {
    title: "Artificial Intelligence and Automation",
    content:
      "Artificial intelligence (AI) and automation have the potential to transform businesses across industries. Our team helps organizations harness the power of AI to streamline processes, enhance productivity, and deliver personalized customer experiences.",
  },
];

const accordionDataBottom = [
  {
    title: "Quality Craftsmanship: The Heart of Our Endeavor",
    content:
      "At UP MSME Mart Display Center, we recognize and celebrate the profound impact of exquisite craftsmanship on society. Each product featured in our display center embodies the legacy of generations of skilled artisans. We strive to maintain the highest standards of quality and authenticity, ensuring that every item we offer reflects the rich heritage and cultural identity of Uttar Pradesh.                      ",
  },
  {
    title: "Enriching Lives, One Sale at a Time",
    content:
      "When you choose to shop at our display center, you become an integral part of the larger mission to uplift lives and empower communities. With every purchase, you contribute to the financial well-being of artisans, craftsmen, and designers, providing them with a sustainable source of income. Your support directly translates into better education, improved healthcare, and a brighter future for the families and communities involved.",
  },
  {
    title: "Unveiling the Beauty of Uttar Pradesh's Artistry",
    content:
      "The products available at UP MSME Mart Display Center showcase the unrivaled beauty of Uttar Pradesh’s artistic traditions. From intricately woven textiles to finely carved wooden artifacts, each piece narrates a story of skill, passion, and cultural heritage. Whether you’re searching for a meaningful gift or adding a touch of elegance to your home, our collection offers a diverse array of choices that are sure to captivate your senses.                      ",
  },
  {
    title: "Artificial Intelligence and Automation",
    content:
      "Artificial intelligence (AI) and automation have the potential to transform businesses across industries. Our team helps organizations harness the power of AI to streamline processes, enhance productivity, and deliver personalized customer experiences.",
  },
];

const Accordion = ({ data }) => {
  const [openIndex, setOpenIndex] = useState(-1);

  const handleClick = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <div className="retail-accordion-container">
      {data.map((item, index) => (
        <motion.div
          className={`retail-accordion-card ${
            openIndex === index ? "active" : ""
          }`}
          key={index}
          onHoverStart={() => setOpenIndex(index)}
          onHoverEnd={() => setOpenIndex(-1)}
        >
          <div
            className="retail-accordion-header"
            onClick={() => handleClick(index)}
          >
            <span className="retail-accordion-title">{item.title}</span>
            <span
              className={`retail-arrow ${openIndex === index ? "open" : ""}`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                height="24px"
                viewBox="0 -960 960 960"
                width="24px"
                fill="#FFA500"
              >
                <path d="M480-344 240-584l56-56 184 184 184-184 56 56-240 240Z" />
              </svg>
            </span>
          </div>
          <motion.div
            className="retail-accordion-content"
            initial={{ height: 0, opacity: 0 }}
            animate={
              openIndex === index
                ? { height: "auto", opacity: 1 }
                : { height: 0, opacity: 0 }
            }
            transition={{ duration: 0.4 }}
          >
            <p dangerouslySetInnerHTML={{ __html: item.content }} />
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
};

const RetailAccordion = () => {
  const fadeIn = (delay = 0) => ({
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay } },
  });

  return (
    <section className="retail-accordion-section">
      <div className="retail-accordion-container-wrapper">
        <div className="retail-accordion-row">
          <motion.div
            className="retail-accordion-left"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn(0.2)}
          >
            <Accordion data={accordionDataTop} />
          </motion.div>

          <motion.div
            className="retail-accordion-right"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn(0.2)}
          >
            <Accordion data={accordionDataBottom} />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default RetailAccordion;
