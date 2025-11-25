import React, { useRef, useEffect, useState } from "react";
import "./RetailBusinessUnit.css";

const RetailBusinessUnit = ({ heading, subheading, paragraph, image, reverse }) => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(sectionRef.current);
        }
      },
      {
        threshold: 0.2, // Trigger when 20% of the section is visible
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={sectionRef}
      className={`retail-section ${reverse ? "reverse" : ""} ${visible ? "fade-in" : "fade-out"}`}
    >
      <div className="retail-text">
        <h2 className="retail-heading">{heading}</h2>
        <div className="underline"></div>
        {subheading && <h4 className="retail-subheading">{subheading}</h4>}
        <p className="retail-paragraph">{paragraph}</p>
      </div>
      <div
        className="retail-image"
        style={{ backgroundImage: `url(${image})` }}
      ></div>
    </div>
  );
};

export default RetailBusinessUnit;
