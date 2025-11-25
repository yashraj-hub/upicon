import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./PopMenu.css";

export default function PopMenu({ onClose }) {
  const [closing, setClosing] = useState(false);
  const [knowledgeOpen, setKnowledgeOpen] = useState(false);
  const location = useLocation();

  const handleClose = () => {
    if (closing) return; // Prevent double clicks
    setClosing(true);
    setTimeout(() => onClose(), 280); // fade-out sync
  };

  const handleOverlayClick = (e) => {
    if (e.target.classList.contains("popmenu-overlay")) {
      handleClose();
    }
  };

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => (document.body.style.overflow = "auto");
  }, []);

  const isActive = (path) => (location.pathname === path ? "active-menu" : "");

  return (
    <div
      className={`popmenu-overlay ${closing ? "fade-out" : ""}`}
      onClick={handleOverlayClick}
    >
      <button className="popmenu-close-btn" onClick={handleClose}>✕</button>

      <div className="popmenu-inner" onClick={(e) => e.stopPropagation()}>
        <div className="popmenu-grid">

          {/* MENU */}
          <div className="popmenu-column">
            <h3>Menu</h3>
            <ul>
              <li><Link className={isActive("/")} to="/" onClick={handleClose}>Home</Link></li>
              <li><Link className={isActive("/about-us")} to="/about-us" onClick={handleClose}>About Us</Link></li>
              <li><Link className={isActive("/business-units")} to="/business-units" onClick={handleClose}>Business Units</Link></li>
              <li><Link className={isActive("/cmyuva")} to="/cmyuva" onClick={handleClose}>CM Yuva</Link></li>
              <li><Link target="_blank" to="https://youthadda.msmeosem.in/" onClick={handleClose}>Youth Adda</Link></li>
              <li><Link className={isActive("/careers")} to="/careers" onClick={handleClose}>Careers</Link></li>
              <li><Link className={isActive("/contact")} to="/contact" onClick={handleClose}>Contact</Link></li>

              <li>
                <span
                  className="popup-dropdown-toggle"
                  onClick={() => setKnowledgeOpen(!knowledgeOpen)}
                >
                  Knowledge Bank {knowledgeOpen ? "▲" : "▼"}
                </span>

                <ul className={`dropdown-list ${knowledgeOpen ? "open" : ""}`}>
                  <li><Link className={isActive("/articles")} to="/articles" onClick={handleClose}>Articles & Research Papers</Link></li>
                  <li><Link className={isActive("/odop")} to="/odop" onClick={handleClose}>ODOP Product of the Month</Link></li>
                  <li><Link className={isActive("/karigar")} to="/karigar" onClick={handleClose}>UP KE Karigar</Link></li>
                  <li><Link className={isActive("/webinars")} to="/webinars" onClick={handleClose}>Webinars & Podcasts</Link></li>
                </ul>
              </li>
            </ul>
          </div>

          {/* ABOUT */}
          <div className="popmenu-column">
            <h3>About Us</h3>
            <ul>
              <li><Link to="/coming-soon" onClick={handleClose}>Overview</Link></li>
              <li><Link to="/coming-soon" onClick={handleClose}>Clients</Link></li>
              <li><Link to="/coming-soon" onClick={handleClose}>Board of Directors</Link></li>
              <li><Link to="/coming-soon" onClick={handleClose}>Historical Journey</Link></li>
            </ul>
          </div>

          {/* VERTICALS 1 */}
          <div className="popmenu-column">
            <h3>Our Verticals</h3>
            <ul>
              <li><Link className={isActive("/consultancy")} to="/consultancy" onClick={handleClose}>Consultancy</Link></li>
              <li><Link className={isActive("/retail")} to="/retail" onClick={handleClose}>Retail</Link></li>
              <li><Link className={isActive("/skill-development")} to="/skill-development" onClick={handleClose}>Skill Development and Entrepreneurship</Link></li>
              <li><Link className={isActive("/csr-training")} to="/csr-training" onClick={handleClose}>CSR Training</Link></li>
            </ul>
          </div>

          {/* VERTICALS 2 */}
          <div className="popmenu-column">
            <h3>Our Verticals</h3>
            <ul>
              <li><Link className={isActive("/financial-Inclusion")} to="/financial-Inclusion" onClick={handleClose}>Banking and Financial Inclusion</Link></li>
              <li><Link className={isActive("/technology")} to="/technology" onClick={handleClose}>Technology and Innovation</Link></li>
              <li><Link className={isActive("/empowerment")} to="/empowerment" onClick={handleClose}>Workforce Empowerment</Link></li>
            </ul>
          </div>

          {/* INITIATIVES */}
          <div className="popmenu-column">
            <h3>Initiatives</h3>
            <ul>
              <li><Link to="/coming-soon" onClick={handleClose}>E-Learning for Micro Entrepreneurs</Link></li>
              <li><Link to="/coming-soon" onClick={handleClose}>Financing for Entrepreneurs</Link></li>
            </ul>
          </div>

          {/* MEDIA */}
          <div className="popmenu-column">
            <h3>Media</h3>
            <ul>
              <li><Link to="/coming-soon" onClick={handleClose}>Latest News</Link></li>
              <li><Link to="/coming-soon" onClick={handleClose}>Social Media</Link></li>
              <li><Link to="/coming-soon" onClick={handleClose}>Events</Link></li>
            </ul>
          </div>

          {/* FINANCE / LOANS */}
          <div className="popmenu-column">
            <h3>Finance/Loans</h3>
            <ul>
              <li><Link to="/coming-soon" onClick={handleClose}>E-Rickshaw Financing</Link></li>
              <li><Link to="/coming-soon" onClick={handleClose}>MSME Financing</Link></li>
              <li><Link to="/coming-soon" onClick={handleClose}>Agri Financing</Link></li>
            </ul>
          </div>

          {/* PROJECTS 1 */}
          <div className="popmenu-column">
            <h3>Projects</h3>
            <ul>
              <li><Link to="/coming-soon" onClick={handleClose}>Vishwakarma Shram Samman Yojna</Link></li>
              <li><Link to="/coming-soon" onClick={handleClose}>Mission Shakti</Link></li>
              <li><Link to="/coming-soon" onClick={handleClose}>One District One Product</Link></li>
              <li><Link to="/coming-soon" onClick={handleClose}>Jal Jeevan Mission</Link></li>
              <li><Link to="/coming-soon" onClick={handleClose}>RAMP</Link></li>
              <li><Link to="/coming-soon" onClick={handleClose}>MSME OSEM</Link></li>
            </ul>
          </div>

          {/* PROJECTS 2 */}
          <div className="popmenu-column">
            <h3>Projects</h3>
            <ul>
              <li><Link to="/coming-soon" onClick={handleClose}>PRAVEEN (Secondary Education)</Link></li>
              <li><Link to="/coming-soon" onClick={handleClose}>Short Term Training (STT)</Link></li>
              <li><Link to="/coming-soon" onClick={handleClose}>OBC Training</Link></li>
              <li><Link to="/coming-soon" onClick={handleClose}>SC ST Hub</Link></li>
              <li><Link to="/coming-soon" onClick={handleClose}>Bihar Elderline</Link></li>
              <li><Link to="/coming-soon" onClick={handleClose}>MSME Mart</Link></li>
            </ul>
          </div>

          {/* PROJECTS 3 */}
          <div className="popmenu-column">
            <h3>Projects</h3>
            <ul>
              <li><Link to="/coming-soon" onClick={handleClose}>PM Daksh</Link></li>
              <li><Link to="/coming-soon" onClick={handleClose}>GERIATRIC</Link></li>
              <li><Link to="/coming-soon" onClick={handleClose}>SANKALP</Link></li>
              <li><Link to="/coming-soon" onClick={handleClose}>Atal Bhujal Yojna</Link></li>
              <li><Link to="/coming-soon" onClick={handleClose}>PMKVY 4.0</Link></li>
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
}
