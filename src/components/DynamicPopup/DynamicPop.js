import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./DynamicPop.css";
import popImage from "../../assets/Job_Post.png";

const DynamicPop = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsOpen(true), 800); // Auto-open delay
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsOpen(false);
      setIsClosing(false);
    }, 300); // Match fade duration
  };

  if (!isOpen && !isClosing) return null;

  const stateClass = isClosing ? "fadeout" : "fadein";

  return (
    <div className={`dynamicpopup-overlay ${stateClass}`} onClick={handleClose}>
      <div className="dynamicpopup-container" onClick={(e) => e.stopPropagation()}>
        <span className="dynamicpopup-close" onClick={handleClose}>
          &times;
        </span>
        <img src={popImage} alt="Popup" className="dynamicpopup-img" />
        <Link to="/careers" className="dynamicpopup-btn">
          Apply Now
        </Link>
      </div>
    </div>
  );
};

export default DynamicPop;
