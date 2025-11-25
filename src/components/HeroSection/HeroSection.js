import React, { useEffect, useRef } from "react";
import "./HeroSection.css";

export default function HeroSection({
  titleLines,
  buttonText,
  buttonLink,
  backgroundImage,
  overlayColor,
  backgroundPosition = "center center", // Default both axes
  parallaxIntensity = 0.4, // Optional: allows control of parallax strength
}) {
  const sectionRef = useRef(null);
  const yOffset = useRef(0);
  const targetOffset = useRef(0);

  // Split X and Y positions (e.g. "center top" or "80% 50%")
  const [posX, posY] = backgroundPosition.split(" ");

  useEffect(() => {
    const handleScroll = () => {
      targetOffset.current = window.scrollY * parallaxIntensity;
    };

    const animate = () => {
      // Smooth interpolation (lerp)
      yOffset.current += (targetOffset.current - yOffset.current) * 0.08;

      if (sectionRef.current) {
        // Animate only Y part — keep user-defined X fixed
        sectionRef.current.style.backgroundPosition = `${posX || "center"} calc(${posY || "center"} - ${yOffset.current}px)`;
      }

      requestAnimationFrame(animate);
    };

    window.addEventListener("scroll", handleScroll);
    animate();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [posX, posY, parallaxIntensity]);

  return (
    <section
      ref={sectionRef}
      className="hero-section"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundPosition: backgroundPosition,
      }}
    >
      {/* Overlay */}
      <div
        className="hero-overlay"
        style={{ background: overlayColor || "rgba(0, 0, 0, 0.54)" }}
      ></div>

      {/* Content */}
      <div className="hero-content">
        {titleLines?.map((lineObj, index) => (
          <h1 key={index} className={`hero-line hero-line-${index}`}>
            {lineObj.text}
          </h1>
        ))}

        {buttonText && buttonLink && (
          <a
            href={buttonLink}
            className="hero-btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            {buttonText}
          </a>
        )}
      </div>
    </section>
  );
}
