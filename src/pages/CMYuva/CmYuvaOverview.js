import React, { useState, useEffect, useRef } from "react";
import { FaWhatsapp } from "react-icons/fa";
import "./CmYuvaOverview.css";

export default function CmYuvaOverview() {
  const [isOpen1, setIsOpen1] = useState(true);
  const [isOpen2, setIsOpen2] = useState(true);

  const fadeRefs = useRef([]);
  fadeRefs.current = [];

  const addToRefs = (el) => {
    if (el && !fadeRefs.current.includes(el)) {
      fadeRefs.current.push(el);
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    fadeRefs.current.forEach((el) => observer.observe(el));

    return () => {
      fadeRefs.current.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <section className="cmyuva-hero">
      <div className="cmyuva-hero-container">
        {/* Heading + underline */}
        <h1 className="cmyuva-heading fade-in" ref={addToRefs}>
          Overview
        </h1>
        <div className="cmyuva-underline fade-in" ref={addToRefs}></div>

        {/* Subheading */}
        <h3 className="cmyuva-subheading fade-in" ref={addToRefs}>
          CM Yuva Entrepreneurship Training Program
        </h3>

        {/* Paragraph */}
        <p className="cmyuva-para fade-in" ref={addToRefs}>
          CM YUVA Entrepreneurship Training Program is the first step towards CM
          YUVA Loan conducted by UPICON (U.P. Industrial Consultancy limited).
          Participants must complete a 5-day online training, qualify a
          30-minute online assessment. Upon successful completion, they receive
          a certification that can help them secure a bank loan of up to ₹5
          lakhs to start their own business or entrepreneurial venture.
        </p>

        {/* WhatsApp Button */}
        <a
          href="https://www.whatsapp.com/channel/0029VbAsbTtIHphRAsZ8bJ3u"
          target="_blank"
          rel="noopener noreferrer"
          className="cmyuva-whatsapp-btn fade-in"
          ref={addToRefs}
        >
          <FaWhatsapp className="whatsapp-icon" />
          Join WhatsApp Channel
        </a>

        {/* ---------------- First Accordion ---------------- */}
        <div className="cmyuva-accordion">
          <div className="accordion-header" onClick={() => setIsOpen1(!isOpen1)}>
            <h4>Here’s what you need to know:</h4>
            <a
              href="https://udyami.upicon.in/login"
              target="_blank"
              rel="noopener noreferrer"
              className="register-btn"
              onClick={(e) => e.stopPropagation()}
            >
              Register Now
            </a>
          </div>

          <div className={`accordion-content ${isOpen1 ? "open" : ""}`}>
            <div className="accordion-grid">
              <div className="accordion-left fade-in" ref={addToRefs}>
                <ul>
                  <li>5-day online entrepreneurship training.</li>
                  <li>30-hours total reading training content.</li>
                  <li>30-minute online assessment.</li>
                  <li>Govt-recognized certificate upon completion.</li>
                  <li>Eligible to apply for a bank loan up to ₹5,00,000.</li>
                  <li>
                    Ideal for aspiring youth & first-time entrepreneurs in Uttar Pradesh.
                  </li>
                </ul>
              </div>
              <div className="accordion-right fade-in" ref={addToRefs}>
                <iframe
                  src="https://www.youtube.com/embed/S5WiHDY3VVE"
                  title="CM YUVA Entrepreneurial Training Program | Certification Course | UPICON"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>
        </div>

        {/* ---------------- Second Accordion ---------------- */}
        <div className="cmyuva-accordion">
          <div className="accordion-header" onClick={() => setIsOpen2(!isOpen2)}>
            <h4>
              How to Login and Register for the CM YUVA Entrepreneurship Course (EP)?
            </h4>
          </div>

          <div className={`accordion-content ${isOpen2 ? "open" : ""}`}>
            <div className="accordion-grid">
              <div className="accordion-left step-guide">
                <p className="fade-in" ref={addToRefs}>
                  Here's a simple, step-by-step guide to help you register, log in, and start your journey:
                </p>
                <ul>
                  {[
                    "Visit upicon.in.",
                    "Click on e-Learning.",
                    "Select the CM YUVA EP Course.",
                    "If you're a new user, Register yourself.",
                    "After successful registration, login with your credentials.",
                    "Enroll in the course by making the payment.",
                    "The course list will be displayed on your dashboard.",
                    "On successful completion of the online assessment, you will be awarded the certificate."
                  ].map((step, index) => (
                    <li
                      key={index}
                      className="fade-in"
                      style={{ transitionDelay: `${0.2 * index}s` }}
                      ref={addToRefs}
                    >
                      <span className="step-number">Step {index + 1}:</span> {step}
                    </li>
                  ))}
                </ul>
                <p className="fade-in" style={{ transitionDelay: "1.8s", color:'#333' }} ref={addToRefs}>
                  You can now begin learning and work toward your <strong>CM YUVA EP Certificate</strong> —a key document to help you secure funding and take your entrepreneurial dreams forward.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
