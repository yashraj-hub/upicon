import React, { useEffect, useRef } from "react";
import "./OurOffice.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBuilding,
  faLandmark,
  faStoreAlt,
  faCity,
  faUniversity,
} from "@fortawesome/free-solid-svg-icons";

export default function OurOffice() {
  const cardRefs = useRef([]);

  const offices = [
    {
      city: "Lucknow",
      icon: faBuilding,
      name: "Corporate Office - Lucknow",
      address:
        "A-708-709, 7th Floor, Summit Building, Vibhuti Khand, Gomti Nagar, Lucknow – 226 010, Uttar Pradesh",
      phone: "",
    },
    {
      city: "Kanpur",
      icon: faLandmark,
      name: "Registered Office - Kanpur",
      address: "5th Floor, Kabir Bhawan, G.T. Road, Kanpur – 208002, Uttar Pradesh",
      phone: "+91-884-013-1822",
    },
    {
      city: "Noida",
      icon: faStoreAlt,
      name: "Branch Office - Noida",
      address: "Administrative Block, Sector-VI, Noida–201301, Uttar Pradesh",
      phone: "+91-895-434-4715",
    },
    {
      city: "Bhopal",
      icon: faCity,
      name: "Zonal Office - Bhopal",
      address: "36B, In front of G-Shy Hotel, Zone 2, MP Nagar, Bhopal-462011, M.P.",
      phone: "+91-971-370-6201",
    },
    {
      city: "Prayagraj",
      icon: faUniversity,
      name: "Branch Office - Prayagraj",
      address: "2nd Floor, 30/9C/3, P.D. Tandon Road, Civil Lines, Prayagraj – 211001, U.P.",
      phone: "+91-945-322-7566",
    },
  ];

  // Intersection Observer for scroll animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add("animate");
            }, index * 150);
          }
        });
      },
      { threshold: 0.3 }
    );

    cardRefs.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="our-office-section">
      <div className="overlay"></div>
      <div className="office-content">
        <h2 className="office-heading">
          <span>Our Office</span>
        </h2>
        <div className="office-container">
          {/* Left Column */}
          <div className="office-column left">
            {offices.slice(0, 3).map((office, index) => (
              <div
                key={index}
                className="office-item"
                ref={(el) => (cardRefs.current[index] = el)}
              >
                <div className="office-details">
                  <h3>
                    <FontAwesomeIcon icon={office.icon} className="office-icon" />
                    {office.name}
                  </h3>
                  <p>
                    {office.address}
                    {office.phone && <span className="phone">{office.phone}</span>}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column */}
          <div className="office-column right">
            {offices.slice(3).map((office, index) => (
              <div
                key={index + 3}
                className="office-item"
                ref={(el) => (cardRefs.current[index + 3] = el)}
              >
                <div className="office-details">
                  <h3>
                    <FontAwesomeIcon icon={office.icon} className="office-icon" />
                    {office.name}
                  </h3>
                  <p>
                    {office.address}
                    {office.phone && <span className="phone">{office.phone}</span>}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
