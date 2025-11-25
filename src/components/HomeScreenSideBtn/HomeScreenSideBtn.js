import React, { useEffect, useState } from "react";
import "./HomeSideButtons.css";
import { Link } from "react-router-dom";

const HomeSideButtons = () => {
  const [visible, setVisible] = useState(false); // start hidden for fade-in

  useEffect(() => {
    // Fade in after a short delay on page load
    const timeout = setTimeout(() => setVisible(true), 2500); // 100ms delay

    const scrollThreshold = 50; // adjust scroll amount to hide buttons

    const handleScroll = () => {
      const currentScroll = window.pageYOffset;

      if (currentScroll <= scrollThreshold) {
        // Near top -> show buttons
        setVisible(true);
      } else {
        // Scrolled down -> hide buttons
        setVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      clearTimeout(timeout);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className={`my-side-buttons ${visible ? "my-fade-in" : "my-fade-out"}`}>
      <Link target="blank" style={{textDecoration:'none'}} to="https://udyami.upicon.in/" className="my-side-btn my-e-learning">e-Learning</Link>
      <Link to="/articles-research" style={{textDecoration:'none'}} className="my-side-btn my-latest-news">Latest News</Link>
    </div>
  );
};

export default HomeSideButtons;
