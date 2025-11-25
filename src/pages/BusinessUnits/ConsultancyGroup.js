import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import "./ConsultancyGroup.css";
import groupImg from "../../assets/business/bis2.png";

const ConsultancyGroup = () => {
  const [expertCount, setExpertCount] = useState(0);
  const [assignmentCount, setAssignmentCount] = useState(0);
  const [startCount, setStartCount] = useState(false);

  // Counter animation
  useEffect(() => {
    if (!startCount) return;

    let expertTarget = 50;
    let assignmentTarget = 2000;

    let expertInterval = setInterval(() => {
      setExpertCount((prev) => {
        if (prev < expertTarget) return prev + 1;
        clearInterval(expertInterval);
        return prev;
      });
    }, 50);

    let assignmentInterval = setInterval(() => {
      setAssignmentCount((prev) => {
        if (prev < assignmentTarget) return prev + 20;
        clearInterval(assignmentInterval);
        return prev;
      });
    }, 20);

    return () => {
      clearInterval(expertInterval);
      clearInterval(assignmentInterval);
    };
  }, [startCount]);

  // Fade-in motion variant
  const fadeIn = (delay = 0) => ({
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay } },
  });

  return (
    <section className="consultancy-group-section">
      <div className="consultancy-group-container">
        {/* Left 50% content */}
        <div className="consultancy-group-left">
          <motion.div
            className="cg-heading-wrapper"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn(0)}
          >
            <h2 className="cg-heading">Business Unit</h2>
            <div className="cg-heading-underline"></div>
          </motion.div>

          <motion.p
            className="cg-subheading"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn(0.2)}
          >
            Consultancy Group
          </motion.p>

          <motion.p
            className="cg-paragraph"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn(0.4)}
          >
            Consultancy has gone from being a one-way street, to a two-way
            interactive process, to a process that evolves and personalises
            itself based on customised inputs from the client, to now being a
            new revolutionary process pioneered by U.P. Industrial Consultants
            Ltd. With the opening up of the country’s economy in the early 90’s
            and the sudden boom in the early 2000, UPICON realised the
            importance of the growing Banking and Financial market and hence
            stepped into this segment in October 2006, with its Banking, Finance
            & Market Research (BFMR) division. The objective of commencing
            separate operations for this segment was to cater to its various
            needs with special attention and deliberation by a dedicated team of
            experienced bankers, technical and financial experts / consultants
            under a single roof. BFMR division provides techno-commercial
            guidance to the clients. We have technical experts from various
            industries for detailing the projects.
          </motion.p>

          <motion.div
            className="consultancy-group-counters"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn(0.6)}
            onAnimationComplete={() => setStartCount(true)}
          >
            <div className="counter-box">
              <h3>{expertCount}</h3>
              <p>Experts</p>
            </div>
            <div className="counter-box">
              <h3>{assignmentCount}</h3>
              <p>Assignments</p>
            </div>
          </motion.div>

          <motion.button
            className="cg-btn"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn(0.8)}
          >
            Read More
          </motion.button>
        </div>

        {/* Right 50% image */}
        <motion.div
          className="consultancy-group-right"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn(1)}
        >
          <img src={groupImg} alt="Consultancy Group" />
        </motion.div>
      </div>
    </section>
  );
};

export default ConsultancyGroup;
