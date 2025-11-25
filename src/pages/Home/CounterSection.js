// src/components/CounterSection.jsx

import React, { useEffect, useState, useRef } from "react";
import {
  FaAward,
  FaUsers,
  FaTrophy,
  FaBriefcase,
  FaHandshake,
  FaUserTie
} from "react-icons/fa";
import "./CounterSection.css";

const statsData = [
  {
    icon: <FaUsers />,
    number: 500000,
    suffix: " +",
    label: "Entrepreneurs Created",
  },
  { icon: <FaBriefcase />, number: 2000, suffix: " +", label: "Projects" },
  { icon: <FaUserTie />, number: 50, suffix: " +", label: "Experts" },
  { icon: <FaHandshake />, number: 100, suffix: " +", label: "Partnerships" },
  { icon: <FaAward />, number: 50, suffix: " +", label: "Years of Legacy" },
];

function AnimatedNumber({ value }) {
  const [count, setCount] = useState(0);
  const ref = useRef(0);

  useEffect(() => {
    const startValue = ref.current;
    const endValue = value;
    const duration = 1500;
    let startTimestamp = null;

    const animate = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = timestamp - startTimestamp;
      const currentCount = Math.min(
        endValue,
        startValue + (endValue - startValue) * (progress / duration)
      );
      setCount(Math.ceil(currentCount));
      ref.current = currentCount;

      if (progress < duration) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
    return () => (ref.current = 0);
  }, [value]);

  return <span>{count.toLocaleString()}</span>;
}

function StatItem({ icon, number, suffix, label, delay }) {
  const [isVisible, setIsVisible] = useState(false);
  const itemRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        root: null,
        rootMargin: "0px",
        threshold: 0.5,
      }
    );

    if (itemRef.current) {
      observer.observe(itemRef.current);
    }

    return () => {
      if (itemRef.current) {
        observer.unobserve(itemRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={itemRef}
      className={`stat-item ${isVisible ? "fade-in" : ""}`}
      style={{ animationDelay: `${delay}ms` }} // Pass delay to CSS
    >
      <div className="icon-container-small">{icon}</div>
      <h2 className="stat-number-small">
        {isVisible ? <AnimatedNumber value={number} /> : 0}
        {suffix}
      </h2>
      <p className="stat-label-small">{label}</p>
    </div>
  );
}

export default function CounterSection() {
  return (
    <section className="stats-section-no-box">
      <div className="stats-container-no-box">
        {statsData.map((item, index) => (
          <StatItem
            key={index}
            icon={item.icon}
            number={item.number}
            suffix={item.suffix}
            label={item.label}
            delay={index * 200} // Staggered delay of 200ms
          />
        ))}
      </div>
    </section>
  );
}
