// src/components/CMYuva/CmYuvaUdyami.jsx
import React from "react";
import { motion } from "framer-motion";
import "./CmYuvaUdyami.css";

export default function CmYuvaUdyami() {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  return (
    <section className="cmyuva-udyami">
      {/* Parallax background */}
      <div className="cmyuva-udyami-bg"></div>

      {/* Overlay content */}
      <div className="cmyuva-udyami-container">
        {/* Main heading + underline + subheading */}
        <motion.h1
          className="cmyuva-udyami-heading"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
        >
          CM YUVA Udyami (Franchise) Abhiyan
        </motion.h1>
        <motion.div
          className="cmyuva-udyami-underline"
          initial={{ width: 0 }}
          whileInView={{ width: "70px", transition: { duration: 0.8 } }}
          viewport={{ once: true }}
        ></motion.div>
        <motion.h3
          className="cmyuva-udyami-subheading"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
        >
          Empowering Youth, Building Businesses
        </motion.h3>

        {/* Gap */}
        <div className="cmyuva-udyami-gap"></div>

        {/* Sections */}
        <motion.div
          className="cmyuva-udyami-section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
        >
          <h2>Your Gateway to Entrepreneurship</h2>
          <p>
            Entrepreneurship is one of the key drivers of economic growth, and
            CM YUVA Udyami (Franchise) Abhiyan is committed to promoting a new
            wave of business leaders in Uttar Pradesh. This initiative, led by
            UPICON in collaboration with GAME & Franchise India, provides a
            structured platform for the youth to start their own businesses
            through established franchise models, ensuring a smoother and
            risk-free entrepreneurial journey.
          </p>
        </motion.div>

        <motion.div
          className="cmyuva-udyami-section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
        >
          <h2>Being a part of this event, you will get a chance to:</h2>
          <ul className="cmyuva-bullets">
            <li>Explore 30+ trusted franchise opportunities</li>
            <li>
              Avail ₹5-10 lakh collateral-free, interest-free loan under the CM
              Yuva Scheme
            </li>
            <li>Gain essential mentorship and guidance on business management</li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
