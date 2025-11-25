import React from "react";
import AboutHeading from "./AboutHeading";
import { motion } from "framer-motion";
import "./UPICONEmpowering.css";

export default function UPICONEmpowering() {
  const cardData = [
    {
      title: "Facilitate awareness and outreach",
      description:
        "We conduct awareness campaigns under various schemes, including the handicraft program (over 500 trained), VSSY (over 26,000 trained in 27 districts), ODOP (over 6200 trained in 19 Districts), RAMP, ESG, ZED, Geriatric care training (Over 1200 trained in 7 districts) and many more, to give the right information to MSMEs, artisans, and aspiring entrepreneurs about the available schemes and benefits.",
    },
    {
      title: "Provide Training and Skill Development",
      description:
        "We facilitate training programs under several government programs and made by UPICON across Uttar Pradesh aimed at helping artisans and individuals acquire the necessary skills to start and effectively manage their small businesses and maintain their finances. Over the past year, we have implemented approximately 20 different training programs under various government initiatives, training more than 100,000 individuals.",
    },
    {
      title: "Support access to finance and markets",
      description:
        "With the support of our strong network and partnerships with organizations such as SIDBI, RAMP (a World Bank-funded program), ODOP, the Ministry of MSME, Jal Jeevan Mission, Mission Shakti, and more, we assist new small businesses to access and gain financial assistance or other benefits under several government schemes. We also act as facilitators to connect these newbies with potential markets to establish their products and services.",
    },
    {
      title: "Monitor and evaluate program effectiveness",
      description:
        "We monitor and evaluate the effectiveness of our programs by tracking the progress of the initiatives for which we are responsible for the end-to-end execution. We provide feedback to our entire team and relevant members on how to improve processes, training, execution strategies, and other tasks to ensure continuous improvement.",
    },
  ];

  return (
    <section className="upicon-empowering">
      <div className="upicon-empowering-container">
        {/* Heading Section */}
        <AboutHeading
          heading="UPICON Empowering MSMEs and Entrepreneurs"
          subheading="With Government Programs: UPICON Empowering MSMEs and Entrepreneurs"
          paragraph="UPICON takes a proactive role in executing these vital government initiatives, to ensure their effective implementation and maximum impact. We work closely with various government departments and agencies to:"
        />

        {/* Cards Grid */}
        <div className="upicon-cards-grid">
          {cardData.map((card, index) => (
            <motion.div
              key={index}
              className="upicon-card"
              whileHover={{ y: -8, scale: 1.02 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              {/* Card Header */}
              <div className="upicon-card-header">
                <h2>{card.title}</h2>
              </div>

              {/* Card Body */}
              <div className="upicon-card-body">
                <p className="upicon-card-description">{card.description}</p>
                <div className="upicon-card-line"></div>
              </div>
            </motion.div>
          ))}
        </div>
        {/* New Paragraph Section */}
        <div className="relationship-paragraph">
          <p>
            UPICON maintains key relationships with government institutions, the Ministry of MSME, financial institutions (SBI, PNB, Union Bank, World Bank for RAMP, and many more), and other corporations. We uphold these relationships to always maintain our position as one of the prominent facilitators for promoting, financing, and developing the Micro, Small, and Medium enterprises (MSME) sector and establishing the entrepreneurial ecosystem across Uttar Pradesh and many other locations in India.
          </p>
        </div>
      </div>
    </section>
  );
}