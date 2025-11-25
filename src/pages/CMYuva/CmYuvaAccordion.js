import React, { useEffect, useRef, useState } from "react";
import "./CmYuvaAccordion.css";
import joinEventBg from "../../assets/CmYuva/Background.png";

export default function CmYuvaAccordion() {
  const fadeRefs = useRef([]);
  fadeRefs.current = [];
  const addToRefs = (el) => {
    if (el && !fadeRefs.current.includes(el)) fadeRefs.current.push(el);
  };

  // Intersection observer for fade-in
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.1 }
    );
    fadeRefs.current.forEach((el) => observer.observe(el));
    return () => fadeRefs.current.forEach((el) => observer.unobserve(el));
  }, []);

  const accordions = [
    {
      header: "Why this Initiative?",
      heading: "The CM YUVA Udyami (Franchise) Abhiyan aims to:",
      bullets: [
        "Encouraging youth entrepreneurship by offering a well-defined franchise model with guided support.",
        "Ensuring financial accessibility with 100% interest-free, collateral-free loans to make business ownership easier.",
        "Connecting aspiring entrepreneurs with 30+ established franchise brands, minimizing risk and maximizing growth potential.",
        "Promoting self-reliance and skill-based entrepreneurship, helping youth apply their knowledge and training in real-world business scenarios.",
      ],
      para: "The CM YUVA Udyami (Franchise) Abhiyan is structured to support and contribute to the larger vision, providing youth with practical guidance, financial support, and structured opportunities to start and scale their entrepreneurial ventures.",
    },
    {
      header: "Who can Apply?",
      heading: "Age: 21 to 40 years",
      bullets: [
        "Minimum Qualification: 8th pass or equivalent.",
        "Aspiring entrepreneurs who want to start their own business through franchise business model and build a successful future.",
        "This initiative is exclusively for the youth of Uttar Pradesh, providing them with the resources and financial support needed to get started on their entrepreneurial journey through franchise business model.",
      ],
    },
    {
      header: "Key Benefits",
      bullets: [
        "Financial Freedom: Up to ₹5-10 lakh interest-free, collateral-free loans to start a business by getting a franchise.",
        "Guided Success: Directly connect with 30+ reputed franchise brands and industry experts and get to get in touch with thousands of franchise brands online.",
        "Knowledge & Training: Get insights into business ownership, operations, and scaling strategies.",
      ],
    },
    {
      header: "Documents Required",
      bullets: [
        "Skill Documents: Skill Certificate, Training Certificate, Computer Training Certificate, ITI Certification",
        "Project Documents: Project Report, GST Registration (Optional), Udyam Registration (Optional)",
        "Personal Documents: PAN Card, Residency Certificate, Bank Account Details, Notarized Affidavit, Educational Qualification Certificate, Age Proof, Signature, Recent Photograph",
      ],
    },
    // {
    //   header: "Join our Event",
    //   isEvent: true,
    // },
  ];

  // State to track which accordions are open
  const [openStates, setOpenStates] = useState(
    accordions.map(() => true) // all open by default
  );

  const toggleAccordion = (index) => {
    const updatedStates = [...openStates];
    updatedStates[index] = !updatedStates[index];
    setOpenStates(updatedStates);
  };

  return (
    <section className="cmyuva-initiative">
      <div className="initiative-container">
        {accordions.map((acc, idx) => (
          <div key={idx} className="initiative-accordion">
            <div
              className="accordion-header"
              onClick={() => toggleAccordion(idx)}
            >
              <h4>{acc.header}</h4>
            </div>

            {!acc.isEvent && (
              <div
                className={`accordion-content ${
                  openStates[idx] ? "open" : ""
                }`}
              >
                <div className="accordion-left fade-in" ref={addToRefs}>
                  {acc.heading && (
                    <h3 className="initiative-heading fade-in" ref={addToRefs}>
                      {acc.heading}
                    </h3>
                  )}
                  <ul>
                    {acc.bullets?.map((point, i) => (
                      <li
                        key={i}
                        className="fade-in"
                        style={{ transitionDelay: `${0.2 * i}s` }}
                        ref={addToRefs}
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                  {acc.para && (
                    <p
                      className="fade-in initiative-para"
                      style={{ transitionDelay: "0.8s" }}
                      ref={addToRefs}
                    >
                      {acc.para}
                    </p>
                  )}
                </div>
              </div>
            )}

            {acc.isEvent && (
              <div
                className={`accordion-event-content ${
                  openStates[idx] ? "open" : ""
                }`}
                style={{ backgroundImage: `url(${joinEventBg})` }}
              >
                <div className="event-card fade-in" ref={addToRefs}>
                  <h3>Join our Event</h3>
                  <p className="event-date">Coming Soon</p>
                  <p className="event-location">
                    Jupiter Hall, Indira Gandhi Pratishthan, Lucknow
                  </p>
                  <button className="event-btn">Register Now</button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
