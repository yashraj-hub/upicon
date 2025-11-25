import React, { useState } from "react";
import { motion } from "framer-motion";
import "./WorkWith.css";
import topRightImg from "../../assets/business/bus1.png";
import bottomLeftImg from "../../assets/business/bus1.png";

const accordionDataTop = [
  {
    title: "Technology Transfer Division",
    content:
      "The organisation is playing an important role in the transfer of technology. This division locates and arranges transfer of appropriate technology to the prospective entrepreneur. The functions are carried out through a Technology Bank which keeps track of new developments in technologies elsewhere in the world. UPICON keeps participating in various seminars at national and international levels to track technologies commercially exploitable by entrepreneurs in the Indian context.",
  },
  {
    title: "Rural Project Division",
    content:
      "With the continuing emphasis on development of rural sector, UPICON has opened a rural project division for providing consultancy services by way of transfer of suitable technology fitting the rural environment, thereby raising income levels of rural and tribal folks.",
  },
  {
    title: "Management Services Division",
    content:
      "This division offers services for corporate planning, inventory control, financial planning, collaboration arrangement, labour relations industrial management, business administration etc. It also imparts consultancy services in the field of marketing by way of market intelligence studies and market sunvers etc. The studics relating to corporate plans and its achievement, remedies for achiving corporate goles to desired extent etc.",
  },
  {
    title: "Revival and Modernization Division",
    content:
      "Artificial intelligence (AI) and automation have the potential to transform businesses across industries. Our team helps organizations harness AI to streamline processes, enhance productivity, and deliver personalized customer experiences.",
  },
];

const accordionDataBottom = [
  {
    title: "Training and EDP Division",
    content:
      "This division looks after the training needs of entrepreneurs & executives throughout the State. A large number of specially designed programmes are conducted at the instance of government departments, financial institutions & commercial banks, with a view to motivate and improve the latent talent of potential entrepreneurs. Special training programmes are organised for managers, entrepreneurs & workers as per the client’s needs.<br/><br/>UPICON conducts a number of practical training programmes under MEGSAT (Mass Employment Generation through Science & Technology) Scheme of Govt. of India. Special programmes are also organized for women entrepreneurs and for entrepreneurs belonging to scheduled and backward caste.",
  },
  {
    title: "Food Processing Service Centre",
    content:
      "To provide better services to food processing industries through modernisation and technology transfer, UPICON, in collaboration with Central Food Technological Research Institute, Mysore, and Department of Scientific and Industrial Research, has opened a separate centre at Kanpur. The activities of the centre are managed by professionally qualified and experienced technocrats connected with food processing.",
  },
  {
    title: "UPICON's Resources & Strength",
    content:
      "The Company’s main strength is its dedicated team of 26 professionals from different disciplines of engineering, finance, management, and marketing, with 10-25 years of field experience. This team is supported by investigators and subordinate staff whose strength is currently 29. The Company has engineers and technocrats from mechanical, civil, chemical, electrical, metallurgical, textile, and food processing disciplines, besides MBAs in finance and marketing.<br/><br/>To ensure efficient storage and retrieval of information, the Company has modern computers and software. Internet access is being set up for direct connection to international markets for technology and related information. The Company also maintains a well-equipped library for consultants and professionals. UPICON maintains a full-fledged Data Bank for more than 1000 industrial projects across small, medium, and large-scale sectors, regularly updated to reflect changes in technology and the market.<br/><br/>UPICON is continuously setting higher targets and transforming new ideas into useful propositions, supporting faster industrialisation across sectors.",
  },
  {
    title: "Other Areas",
    content: `UPICON has successfully provided services in:<br/><br/>
1. Natural gas utilisation and distribution for clusters of industries.<br/>
2. Development of ancillaries.<br/>
3. Development of backward areas via project identification and infrastructure studies.<br/>
4. Techno-economic appraisal of projects for financial institutions.<br/>
5. Handling new technology and Hi-tech projects for NRI clients.<br/>
6. Food processing support.<br/>
7. Working capital assessment and planning.<br/>
8. Valuation of assets in textile and engineering industries.<br/>
9. Census survey of handicraft artisans in Rajasthan.<br/>
10. Infrastructure development studies for Uttar Pradesh districts under CIB Scheme.<br/>
11. Integrated area development studies.`,
  },
];

const WWAccordion = ({ data }) => {
  const [openIndex, setOpenIndex] = useState(-1);

  const handleHover = (index) => {
    if (window.innerWidth > 1024) setOpenIndex(index);
  };

  const handleLeave = () => {
    if (window.innerWidth > 1024) setOpenIndex(-1);
  };

  const handleClick = (index) => {
    if (window.innerWidth <= 1024)
      setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <div className="ww-accordion-container">
      {data.map((item, index) => (
        <div
          className={`ww-accordion-card ${
            openIndex === index ? "active" : ""
          }`}
          key={index}
          onMouseEnter={() => handleHover(index)}
          onMouseLeave={handleLeave}
        >
          <div
            className="ww-accordion-header"
            onClick={() => handleClick(index)}
          >
            <span className="ww-accordion-title">{item.title}</span>

            <span className={`ww-arrow ${openIndex === index ? "open" : ""}`}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                height="24px"
                width="24px"
                viewBox="0 -960 960 960"
                fill="#333"
              >
                <path d="M480-344 240-584l56-56 184 184 184-184 56 56-240 240Z" />
              </svg>
            </span>
          </div>

          <motion.div
            className="ww-accordion-content"
            initial={{ height: 0, opacity: 0 }}
            animate={
              openIndex === index
                ? { height: "auto", opacity: 1 }
                : { height: 0, opacity: 0 }
            }
            transition={{ duration: 0.4 }}
          >
            <p
              dangerouslySetInnerHTML={{
                __html: item.content,
              }}
            />
          </motion.div>
        </div>
      ))}
    </div>
  );
};

const WorkWith = () => {
  const wwFadeIn = (delay = 0) => ({
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay } },
  });

  return (
    <section className="ww-parallax-section">
      <div className="ww-container">
        <motion.div
          className="ww-heading-wrapper"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={wwFadeIn(0)}
        >
          <h2 className="ww-heading">Works with</h2>
          <div className="ww-heading-underline"></div>
          <p className="ww-subheading">Consultancy Group</p>
          <p className="ww-paragraph">
            Consultancy has evolved from a one-way street to a two-way
            interactive process, personalized based on client input. UPICON
            pioneered this revolutionary approach. With the opening up of the
            country’s economy, UPICON expanded into Banking, Finance & Market
            Research (BFMR) division, providing techno-commercial guidance with
            experienced experts under a single roof.
          </p>
        </motion.div>

        {/* Top Row */}
        <div className="ww-row">
          <motion.div
            className="ww-left"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={wwFadeIn(0.2)}
          >
            <WWAccordion data={accordionDataTop} />
          </motion.div>

          <motion.div
            className="ww-right"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={wwFadeIn(0.4)}
          >
            <img src={topRightImg} alt="Top Right" />
          </motion.div>
        </div>

        {/* Bottom Row */}
        <div className="ww-row">
          <motion.div
            className="ww-left"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={wwFadeIn(0.6)}
          >
            <img src={bottomLeftImg} alt="Bottom Left" />
          </motion.div>

          <motion.div
            className="ww-right"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={wwFadeIn(0.8)}
          >
            <WWAccordion data={accordionDataBottom} />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WorkWith;
