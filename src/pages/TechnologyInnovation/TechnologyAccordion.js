import React, { useEffect, useState } from "react";
import "./TechnologyAccordion.css";
import ParallaxBg from "../../assets/business/bussinitbg1.png";

export default function TechnologyAccordion() {
  const [visible, setVisible] = useState(false);

  const accordionItems = [
    {
      question: "Data Analysis and Insights",
      answer:
        "Data is the fuel that powers the digital world. Our experts excel in gathering, analyzing, and interpreting data to extract meaningful insights. By leveraging advanced analytics techniques, we help our clients uncover hidden patterns, identify trends, and make data-driven decisions.",
    },
    {
      question: "Digital Marketing Strategies",
      answer:
        "Our team specializes in developing customized marketing campaigns that leverage various channels, such as social media, search engine optimization (SEO), content marketing, and email marketing. We ensure that our clients’ brand messages are delivered to the right people at the right time.",
    },
    {
      question: "Cloud Computing and Infrastructure",
      answer:
        "Cloud computing has revolutionized the way businesses store, process, and access data. Our experts assist our clients in migrating their operations to the cloud, enabling them to leverage scalable and cost-effective infrastructure.",
    },
    {
      question: "Artificial Intelligence and Automation",
      answer:
        "Artificial intelligence (AI) and automation have the potential to transform businesses across industries. Our team helps organizations harness the power of AI to streamline processes, enhance productivity, and deliver personalized customer experiences.                      ",
    },
  ];

  // Fade-in animation on scroll
  useEffect(() => {
    const onScroll = () => {
      const section = document.querySelector(".tech-accordion-container");
      if (section) {
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) setVisible(true);
      }
    };
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      className="tech-accordion-wrapper"
      style={{ backgroundImage: `url(${ParallaxBg})` }}
    >
      <div className={`tech-accordion-container ${visible ? "visible" : ""}`}>
        <h2 className="tech-accordion-heading">
          Innovation in Action
          <div className="tech-accordion-underline"></div>
        </h2>

        <div className="tech-accordion-list">
          {accordionItems.map((item, index) => (
            <div key={index} className="tech-accordion-item">
              <div className="tech-accordion-question">
                {item.question}
                <span className="tech-accordion-icon">+</span>
              </div>

              <div className="tech-accordion-answer-wrapper">
                <p className="tech-accordion-answer">{item.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
