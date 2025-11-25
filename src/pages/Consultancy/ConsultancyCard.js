import React, { useEffect, useRef } from "react";
import "./ConsultancyCard.css";

import card1 from "../../assets/Consultancy/1749207003.webp";
import card2 from "../../assets/Consultancy/Dorne.jpg";
import card3 from "../../assets/Consultancy/Tendering.png";
import card4 from "../../assets/Consultancy/ProjectManagement.jpg";
import card5 from "../../assets/Consultancy/concept.jpg";
import card6 from "../../assets/Consultancy/istockphoto.jpg";

const cardsData = [
  {
    img: card1,
    title: "BLOCK CHAIN",
    desc: "Block chain is a system of recording information in a way that makes it difficult or impossible to change, hack, or cheat the system. A block chain is essentially a digital ledger of transactions that is duplicated and distributed across the entire network of computer systems on the block chain.",
  },
  {
    img: card2,
    title: "DRONE SURVEY",
    desc: "Drone Survey offers enormous potential to GIS professionals. It is possible to carry out topographic surveys of same quality as highly accurate measurements collected by traditional methods, but in a fraction of time. This substantially reduces the cost of site survey & workload of specialists in the field.",
  },
  {
    img: card3,
    title: "TENDERING PROCESS",
    desc: "Through GEM and E-Tender, software portal the process of steps generally include the call for submissions, the bid of submission, the selection process, and the formation of the contract. Once these steps are all complete, the contractor starts the project and sees it through completion.",
  },
  {
    img: card4,
    title: "PMU",
    desc: "Project management is the application of processes, methods, skills, knowledge and experience to achieve specific project objectives according to the project acceptance criteria within agreed parameters. Project management has final deliverables that are constrained to a finite timescale and budget.",
  },
  {
    img: card5,
    title: "SAFETY AUDIT",
    desc: "Safety audits are about accountability. Safety audits are intended to assure that effective program elements are in place for identifying, eliminating, or controlling hazards that could adversely impact a company’s physical & human assets. We have dedicated & experienced team around across all sectors.",
  },
  {
    img: card6,
    title: "PMA",
    desc: "An agency handles several tasks required to deliver on their clients projects. Whether it’s on boarding new customers or creating deliverable and rendering services, it takes a system to make it all work. It means the unit responsible for coordinating and supervising the overall day-to-day carrying out of the Project.",
  },
];

const ConsultancyCard = () => {
  const cardsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add("fade-in-visible");
            }, index * 150); // staggered fade-in
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="consultancy-cards-section">
      <div className="consultancy-cards-container">
        <div className="cards-grid">
          {cardsData.map((card, index) => (
            <div
              key={index}
              ref={(el) => (cardsRef.current[index] = el)}
              className="consultancy-card fade-in"
            >
              <img src={card.img} alt={card.title} className="card-image" />
              <h3 className="card-title">{card.title}</h3>
              <p className="card-desc">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ConsultancyCard;
