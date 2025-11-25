import React, { useState, useEffect } from "react";
import "./SliderSection.css";

// Example imports (use your asset folder paths)
import slide1 from "../../assets/object-1.png";
import slide2 from "../../assets/object-2.png";
import slide3 from "../../assets/object-4.png";
import slide4 from "../../assets/Insurance.png";
import slide5 from "../../assets/object-3.png";

import frame from "../../assets/Group48095817.png"; // single frame

const slides = [
  {
    id: 1,
    img: slide1,
    bgImg: frame,
    title: "Want to Revive and accelerate MSME Business?",
    desc: "Get Support from World-Bank Funded Program - RAMP",
    btnText: "Learn More",
  },
  {
    id: 2,
    img: slide2,
    bgImg: frame,
    title: "Need MSME Financial Assistance?",
    desc: "Competent Interest Rates",
    btnText: "Learn More",
  },
  {
    id: 3,
    img: slide3,
    bgImg: frame,
    title: "Do You Want to Become An Entrepreneur?",
    desc: "Easy Steps",
    btnText: "Learn More",
  },
  {
    id: 4,
    img: slide4,
    bgImg: frame,
    title: "Do You Want to Get the Agri-Loan?",
    desc: "Quick Sanction",
    btnText: "Learn More",
  },
  {
    id: 5,
    img: slide5,
    bgImg: frame,
    title: "Enroll Now for CM YUVA Udyami Vikas",
    desc: "Get a certificate after giving the Assessment",
    btnText: "Learn More",
  },
];

export default function SliderSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="slider-section-container">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`slider-slide ${index === current ? "active" : ""}`}
        >
          {/* Left 50% image */}
          <div className="slider-left">
            <img src={slide.img} alt={slide.title} className="slider-img" />
          </div>

          {/* Right 50% content with gradient background and overlay */}
          <div className="slider-right">
            <img src={frame} alt="frame" className="slider-frame" />

            <div className="slider-text">
              <h2>{slide.title}</h2>
              <p>{slide.desc}</p>
             <a  href= {"https://udyami.upicon.in/"} target="blank"> <button>{slide.btnText}</button></a>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation dots */}
      <div className="slider-dots">
        {slides.map((_, idx) => (
          <span
            key={idx}
            className={current === idx ? "slider-dot active" : "slider-dot"}
            onClick={() => setCurrent(idx)}
          ></span>
        ))}
      </div>
    </div>
  );
}
