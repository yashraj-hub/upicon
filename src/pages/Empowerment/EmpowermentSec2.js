import React, { useEffect, useRef, useState } from "react";
import "./EmpowermentSec2.css";
import EmpowermentImage from "../../assets/Empowerment/group_2.png";

export default function EmpowermentSec2() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // optional: stop observing after first reveal
        }
      },
      { threshold: 0.2 } // trigger when 20% of section is visible
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`empowerment2-section fade-in ${isVisible ? "visible" : ""}`}
    >
      <div className="empowerment2-container">
        <div className="empowerment2-image">
          <img src={EmpowermentImage} alt="Workforce Empowerment" />
        </div>
        <div className="empowerment2-text">
          <h2 className="empowerment2-heading">Business Unit</h2>
          <div className="empowerment2-underline"></div>
          <h3 className="empowerment2-subheading">
            Empower, Excel, Succeed: UPICON’s Formula for Workforce Empowerment
          </h3>
          <p className="empowerment2-paragraph">
            UPICON’s initiatives are further bolstered by the support it receives
            from different organizations and departments. Collaborations with
            renowned institutions, industry experts, and government bodies enable
            UPICON to enhance the quality and reach of its programs. This
            collaboration ensures that the workforce receives the best possible
            guidance and support to excel in their respective fields.
          </p>
          <p className="empowerment2-paragraph">
            UPICON’s ultimate goal is to empower the target groups through knowledge
            and skills. By equipping individuals with the necessary tools and
            competencies, UPICON enables them to take charge of their personal and
            professional growth. The organization believes that self-reliance is
            crucial for long-term success and ensures that its programs and
            initiatives foster self-sufficiency among the workforce.
          </p>
        </div>
      </div>
    </section>
  );
}
