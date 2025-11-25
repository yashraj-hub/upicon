import React from "react";
import "./Footer.css";
import upiconLogo from "../../assets/upicon_footer.png";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-section">
      <div className="footer-bg-image"></div>

      <div className="footer-top-overlay">
        <div className="footer-content-wrapper">
          <div className="footer-logo-container">
            <img src={upiconLogo} alt="UPICON Logo" />
          </div>

          <div className="footer-columns-container">
            <div className="footer-column">
              <h4>Quick Links:</h4>
              <ul>
                <li>
                  <Link
                    style={{ textDecoration: "none" }}
                    to="/skill-development"
                  >
                    Training & Skill
                  </Link>
                </li>
                <li>
                  <Link style={{ textDecoration: "none" }} to="/consultancy">
                    Consultancy Group
                  </Link>
                </li>
                <li>
                  <Link style={{ textDecoration: "none" }} to="/csr-training">
                    CSR Training
                  </Link>
                </li>
                <li>
                  <Link style={{ textDecoration: "none" }} to="/cmyuva">
                    CM Yuva
                  </Link>
                </li>
                 <li>
                  <Link style={{ textDecoration: "none" }} to="/contact">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            <div className="footer-column">
              <h4>Registered Office</h4>
              <p style={{ lineHeight: "1.5rem" }}>
                5th Floor, Kabir Bhawan, <br/>G. T. Road, Kanpur <br/> Uttar Pradesh -
                208002
              </p>
            </div>

            <div className="footer-column">
              <h4>Corporate Office Address:</h4>
              <p style={{ lineHeight: "1.5rem" }}>
                7th Floor, Rohtas Summit Building, Vibhuti Khand,<br/> Gomti Nagar,
                Lucknow <br/>Uttar Pradesh - 226 010
              </p>
            </div>

            <div className="footer-column">
              <h4>Office Hours:</h4>
              <p style={{ lineHeight: "1.5rem" }}>
                Mon-Sat: 09:30AM-6:00PM <br/>
                2nd & 4th Sat: Closed <br/>
                Sunday: Closed
              </p>
              {/* <p style={{padding:'2px 0px',margin:'0px'}}>Mon-Sat: 09:30AM-6:00PM</p>
              <p style={{padding:'2px 0px',margin:'0px'}}>2nd & 4th Sat: Closed</p>
              <p style={{padding:'2px 0px',margin:'0px'}}>Sunday: Closed</p> */}
            </div>

            <div className="footer-column">
              <h4>Contact Us:</h4>
              <p>
                Email:{" "}
                <a
                  style={{ textDecoration: "none" ,fontWeight:'bold'}}
                  href="mailto:info@upicon.in"
                >
                  info@upicon.in
                </a>
                <br />
                Phone: <a style={{ textDecoration: "none" ,fontWeight:'bold'}}>0522 423 3727</a>
              </p>
              <p>
                Enquiry:{"   "}<br/> 
                <a
                  style={{ textDecoration: "none",fontWeight:'bold' }}
                  href="mailto:mdoffice@upicon.in"
                >
                   mdoffice@upicon.in
                </a>
              </p>
              <p>
                Banking Support:{" "}<br/> 
                <a
                  style={{ textDecoration: "none" ,fontWeight:'bold'}}
                  href="mailto:fi.up@upicon.in"
                >
                  fi.up@upicon.in
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom-overlay">
        <p className="footer-copyright">
          Copyright ©1974 - {currentYear} UPICON. All rights reserved
        </p>

        <p className="footer-copyright">
          <Link
            to="/privacy-policy"
            style={{ textDecoration: "none", color: "#fff" }}
          >
            Privacy Policy | Terms and Conditions
          </Link>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
