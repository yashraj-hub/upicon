import React, { useEffect, useRef } from "react";
import { FaPlayCircle, FaGraduationCap, FaMobileAlt, FaArrowRight } from "react-icons/fa";
import CenterImage from "../../assets/SkillDevelopment/img(2).jpg";
import "./SkillDevDetails.css";

export default function SkillDevDetails() {
  const items = [
    { icon: <FaPlayCircle className="skill-icon" />, title: "Go Live", desc: "Conducting live training sessions for the candidates to perform, explore and enhance their skills to the fullest." },
    { icon: <FaGraduationCap className="skill-icon" />, title: "Expertise", desc: "The trainings are conducted by experts who are skilled professionals in their field." },
    { icon: <FaMobileAlt className="skill-icon" />, title: "Real Time Monitoring", desc: "Live monitoring of training programs through Web & Mobile applications developed by in-house technology team." },
    { icon: <FaArrowRight className="skill-icon" />, title: "Forward Linkage", desc: "We have launched ‘UP MSME Mart’, a unique gifting outlet providing artisans with sustainable livelihood and market." },
  ];

  const containerRef = useRef(null);

  useEffect(() => {
    const allElements = containerRef.current.querySelectorAll(".fade-in-up");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Safe delay value, default 0
            const delay = Number(entry.target.dataset.delay) || 0;
            setTimeout(() => {
              entry.target.classList.add("appear");
            }, delay);
          }
        });
      },
      { threshold: 0.2 }
    );

    allElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="skill-section" ref={containerRef}>
      {/* Left Column */}
      <div className="skill-col">
        {items.slice(0, 2).map((item, i) => (
          <div
            key={i}
            className="skill-card fade-in-up"
            data-delay={600 + i * 200} // delay after center image
          >
            {item.icon}
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Center Image */}
      <div className="skill-center-img fade-in-up" data-delay={0}>
        <img src={CenterImage} alt="Skill Development" />
      </div>

      {/* Right Column */}
      <div className="skill-col">
        {items.slice(2).map((item, i) => (
          <div
            key={i}
            className="skill-card fade-in-up"
            data-delay={1000 + i * 200} // stagger after left column
          >
            {item.icon}
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
