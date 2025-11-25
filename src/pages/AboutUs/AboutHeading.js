import React from "react";
import "./AboutHeading.css";

export default function AboutHeading({ 
  heading, 
  subheading, 
  paragraph, 
  showButton = false, 
  buttonText = "Learn More", 
  onButtonClick 
}) {
  return (
    <div className="about-heading-wrapper">
      {/* Heading */}
      {heading && (
        <>
          <h3 className="about-heading">{heading}</h3>
          <div className="about-heading-underline"></div>
        </>
      )}

      {/* Subheading */}
      {subheading && <h2 className="about-sec-subheading">{subheading}</h2>}

      {/* Paragraph */}
      {paragraph && <p className="about-paragraph">{paragraph}</p>}

      {/* Optional Button */}
      {showButton && (
        <button className="about-btn" onClick={onButtonClick}>
          {buttonText}
        </button>
      )}
    </div>
  );
}
