import React, { useState, useEffect } from "react";
import "./ScrollOnTop.css";
import { IoIosArrowUp } from "react-icons/io";

export default function ScrollOnTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      // The button should be visible when the user has scrolled down
      if (window.scrollY > 50) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };
    // Add the scroll event listener
    window.addEventListener("scroll", toggleVisibility);
    // Clean up the event listener when the component unmounts
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    // We now apply a class based on the 'visible' state to trigger the animation
    <button
      className={`scroll-top-btn ${visible ? "visible" : ""}`}
      onClick={scrollToTop}
    >
      <IoIosArrowUp />
    </button>
  );
}
