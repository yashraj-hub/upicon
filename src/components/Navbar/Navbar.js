import React, { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import "./Navbar.css";
import logo from "../../assets/upicon.jpg";
import hamburger from "../../assets/Menu.png";
import PopMenu from "./PopMenu";
import DropdownMenu from "./DropdownMenu";

export default function Navbar() {
  const [showMenu, setShowMenu] = useState(false);
  const [fadeMenu, setFadeMenu] = useState(false);
  const [loaded, setLoaded] = useState(false); // trigger fade-in

  useEffect(() => {
    setLoaded(true);
  }, []);

  const handleMenuToggle = () => {
    if (showMenu) {
      setFadeMenu(true);
      setTimeout(() => {
        setShowMenu(false);
        setFadeMenu(false);
      }, 400);
    } else {
      setShowMenu(true);
    }
  };

  const knowledgeBankMenu = [
    { label: "Articles & Research Papers", path: "/articles" },
    {
      label: "Spotlights",
      submenu: [
        { label: "ODOP Product of the Month", path: "/odop" },
        { label: "UP KE Karigar", path: "/karigar" },
      ],
    },
    { label: "Webinars & Podcasts", path: "/webinars" },
    // { label: "Industry News & Updates", path: "/industry-news" },
    {
      label: "FAQ's",
      submenu: [
        { label: "CM Yuva", path: "/cmyuva" },
        { label: "MSME Project Reports", path: "/msme" },
      ],
    },
  ];

  return (
    <>
      <nav className="navbar">
        <div className="nav-container">
          {/* Logo */}
          <div className={`fade-in-item` + (loaded ? " fade-in-delay-1" : "")}>
            <Link to="/">
              <img src={logo} alt="UPICON Logo" className="logo-image" />
            </Link>
          </div>

          {/* Nav Links */}
          <ul className="nav-links">
            <li className={loaded ? "fade-in-item fade-in-delay-2" : ""}>
              <NavLink to="/" end>
                Home
              </NavLink>
            </li>
            <li className={loaded ? "fade-in-item fade-in-delay-3" : ""}>
              <NavLink to="/about-us">About Us</NavLink>
            </li>
            <li className={loaded ? "fade-in-item fade-in-delay-4" : ""}>
              <NavLink to="/business-units">Business Units</NavLink>
            </li>
            <li className={loaded ? "fade-in-item fade-in-delay-5" : ""}>
              <NavLink to="/cmyuva">CM Yuva</NavLink>
            </li>
            <li className={loaded ? "fade-in-item fade-in-delay-6" : ""}>
              <NavLink to="https://youthadda.msmeosem.in/" target="_blank">
                Youth Adda
              </NavLink>
            </li>
            <li className={loaded ? "fade-in-item fade-in-delay-7" : ""}>
              <DropdownMenu
                title={{ label: "Knowledge Bank" }}
                menuItems={knowledgeBankMenu}
              />
            </li>
            <li className={loaded ? "fade-in-item fade-in-delay-8" : ""}>
              <NavLink to="/careers">Careers</NavLink>
            </li>
          </ul>

          {/* Contact & Hamburger */}
          <div
            className={
              `nav-right fade-in-item` + (loaded ? " fade-in-delay-1" : "")
            }
          >
            <Link style={{textDecoration:'none'}} to="/contact" className="contact-btn">
              Contact Us
            </Link>
            <img
              src={hamburger}
              alt="menu"
              className={`menu-image ${showMenu ? "menu-open" : ""} ${
                fadeMenu ? "menu-closing" : ""
              }`}
              onClick={handleMenuToggle}
            />
          </div>
        </div>
      </nav>

      {showMenu && <PopMenu onClose={handleMenuToggle} />}
    </>
  );
}
