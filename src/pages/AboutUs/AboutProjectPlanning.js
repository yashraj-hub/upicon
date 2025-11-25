import React from "react";
import { motion } from "framer-motion";
import AboutHeading from "./AboutHeading";
import "./AboutProjectPlanning.css";
import img1 from "../../assets/aboutframe1.png";
import img2 from "../../assets/aboutframe2.png";
import img3 from "../../assets/aboutframe3.png";
import img4 from "../../assets/aboutframe4.png";
import img5 from "../../assets/aboutframe5.png";
import img6 from "../../assets/aboutframe6.png";
import img7 from "../../assets/aboutframe7.png";

const AboutProjectPlanning = () => {
  // Fade-up animation with 1s delay
  const createFadeUp = (delay = 1) => ({
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6, delay },
  });

  const firstTwoCards = [
    { img: img1, heading: "Strategic Planning", text: "We develop comprehensive plans and strategies to support industrial growth and entrepreneurship. We ensure our plans include a clear execution roadmap, from grassroots levels to appropriately placing manpower, resulting in more entrepreneurs." },
    { img: img2, heading: "Support & Guidance", text: "We provide continuous support and guidance to the small businesses at every stage of their development. This includes helping them plan, get training, assist in getting financial aid, and also help them strategize their marketing and sales." },
  ];

  const middleThreeCards = [
    { img: img3, heading: "Defining Roles and Duties", text: "We are establishing clear hierarchical structures and defining roles for the team to ensure efficient operations without delays for both field and office." },
    { img: img4, heading: "Financial Assistance", text: "We facilitate newcomers to the business industry's access to financial resources through our partnerships with government and non-government financial institutions. We are partners with several banks and financial institutions, such as Agri-loan for agricultural needs, SIDBI, the World Bank for the RAMP project, SBI, UCO, PNB, and more." },
    { img: img5, heading: "Financial Advisory", text: "Following our training programs, we organize several workshops to provide financial guidance that helps micro businesses make informed decisions and achieve their financial goals. These workshops offer valuable advice, assist in getting started with financial processes, and also help them complete their files with the necessary documents." },
  ];

  const lastTwoCards = [
    { 
      img: img6, 
      heading: "Entrepreneurial Support and Development", 
      text: (
        <>
          <p>Creating a nurturing environment, providing market access, and facilitating more support for entrepreneurs to thrive and succeed. For this, we have:</p>
          <p>Communication, Marketing, and Promotional Strategies: We help new businesses execute effective communication, marketing, and promotional strategies successfully. This we do by arranging for different workshops with expert speakers under different programs for new entrepreneurs.</p>
          <p>Call Centre Support System: We offer a robust call centre support system to assist new businesses or aspiring entrepreneurs with their queries, needs, and grievances.</p>
        </>
      )
    },
    { 
      img: img7, 
      heading: "Project Management", 
      text: "We ensure every project we have in hand is managed efficiently from inception to completion. We are able to do this with the help of a professional workforce placed in all the required places appropriately and managed under the proper hierarchy. We have successfully completed the Vishwakarma Shram Samman Yojana project, training more than 26,000 people across 27 districts. In addition, under the Mission Shakti initiative, we trained more than 18,000 women in Uttar Pradesh. The Jal Jeevan Mission saw over 40,000 individuals trained in 5 districts. We also provided Geriatric care training, with more than 1,200 participants trained in 7 districts. In total, we trained over 1 Lakh+ people during the FY 2024-2025 and still counting." },
  ];

  return (
    <section className="project-planning-section">
      <div className="project-planning-container">
        {/* AboutHeading */}
        <motion.div {...createFadeUp(0.5)}>
          <AboutHeading
            heading="Project Planning"
            subheading="How We Execute Projects"
            paragraph="At UPICON, we believe in the power of micro, small, and medium-sized industries to drive economic progress and prosperity to the state. We have a network of dedicated professionals, including office staff, field workers, trainers, and managers, who work tirelessly to provide new businesses with the expertise, resources, and support they need to thrive. We manage and execute each project end-to-end through our detailed execution plans, which include:"
          />
        </motion.div>

        {/* First 2 cards (horizontal) */}
        <div className="project-cards-row">
          {firstTwoCards.map((card, index) => (
            <motion.div {...createFadeUp(0.5 + index * 0.2)} key={index} className="project-card-horizontal">
              <div className="project-card-img">
                <img src={card.img} alt={card.heading} />
              </div>
              <div className="project-card-text">
                <h3>{card.heading}</h3>
                <p>{card.text}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Next 3 cards (vertical) */}
        <div className="project-cards-row project-cards-vertical">
          {middleThreeCards.map((card, index) => (
            <motion.div {...createFadeUp(0.5 + index * 0.2)} key={index} className="project-card-vertical">
              <div className="project-card-img">
                <img src={card.img} alt={card.heading} />
              </div>
              <div className="project-card-text">
                <h3>{card.heading}</h3>
                <p>{card.text}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Last 2 cards (horizontal) */}
        <div className="project-cards-row">
          {lastTwoCards.map((card, index) => (
            <motion.div {...createFadeUp(0.5 + index * 0.2)} key={index} className="project-card-horizontal">
              <div className="project-card-img">
                <img src={card.img} alt={card.heading} />
              </div>
              <div className="project-card-text">
                <h3>{card.heading}</h3>
                {typeof card.text === "string" ? <p>{card.text}</p> : card.text}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Final paragraph */}
        <motion.p {...createFadeUp(0.5)} className="project-paragraph">
          UPICON is dedicated to building a future where industry and society grow together. Our commitment to socio-economic development is evident in our initiatives that empower communities, support small businesses, and create sustainable growth opportunities. We are proud to be a trusted partner to small businesses, helping them overcome the complexities of the industrial world. We are working tirelessly to pave the way for a brighter, more inclusive Uttar Pradesh and India. Together, we can achieve great things and make a lasting impact on the entire small Business Ecosystem. All the initiatives that UPICON takes are to promote entrepreneurship and support the growth of startups in the entire Uttar Pradesh & eventually pan India.
        </motion.p>
      </div>
    </section>
  );
};

export default AboutProjectPlanning;
