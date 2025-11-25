import React from "react";
import "./SocialLinks.css";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function SocialLinks() {
  return (
    <div className="social-links">
      <a href="https://www.facebook.com/people/Upicon/100091460436785/?mibextid=LQQJ4d" target="_blank" rel="noopener noreferrer" className="social-icon">
        <FaFacebookF />
      </a>
      <a href="https://x.com/InfoUpicon" target="_blank" rel="noopener noreferrer" className="social-icon">
        <FaTwitter />
      </a>
      <a href="https://www.instagram.com/upicon_1974/?igsh=bnNoYmF3eHA5Z284" target="_blank" rel="noopener noreferrer" className="social-icon">
        <FaInstagram />
      </a>
      <a href="https://www.linkedin.com/company/upicon1974/" target="_blank" rel="noopener noreferrer" className="social-icon">
        <FaLinkedinIn />
      </a>
    </div>
  );
}
