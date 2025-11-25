import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import HeroSection from "../../components/HeroSection/HeroSection";
import HeroSectionBackground from "../../assets/UPICONWebinars/articalrearch.png";
import "./UPICONWebinars.css";
import cardImg1 from "../../assets/UPICONWebinars/videoimg.png";
import cardImg2 from "../../assets/UPICONWebinars/videoimg1.png";
import cardImg3 from "../../assets/UPICONWebinars/videoimg2.png";
import Footer from "../../components/Footer/Footer";
import SEO from "../../SEO/SEO"; // ✅ using your SEO component

const UPICONWebinars = () => {
  const navigate = useNavigate();

  // ✅ SEO Data for this page
  const seoData = {
    title: "UPICON Webinars & Recorded Sessions | Learn with Experts",
    description:
      "Explore UPICON's collection of educational webinars and recorded sessions on ESG, Advanced Manufacturing Technologies, and more industry insights.",
    keywords:
      "UPICON webinars, recorded sessions, ESG workshop, advanced manufacturing, industry learning, UPICON training, business insights, online seminars",
    author: "UP Industrial Consultants Limited",
    ogTitle: "UPICON Webinars & Recorded Sessions",
    ogDescription:
      "Watch UPICON webinars and recorded sessions covering ESG, digital transformation, and industrial innovation topics.",
    ogImage:
      "https://images.pexels.com/photos/159751/book-address-book-learning-learn-159751.jpeg",
    ogUrl: "https://www.upicon.in/webinars",
    canonical: "https://www.upicon.in/webinars",
  };

  // Scroll animation for fade-in
  useEffect(() => {
    const animatedItems = document.querySelectorAll(".webinar-fade");
    const options = { threshold: 0.2, rootMargin: "0px 0px -50px 0px" };

    const handleScroll = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("webinar-appear");
        observer.unobserve(entry.target);
      });
    }, options);

    animatedItems.forEach((item) => handleScroll.observe(item));
  }, []);

  const cards = [
    { img: cardImg3, title: "ESG Workshop Webinar" },
    { img: cardImg1, title: "ESG Recorded Session" },
    { img: cardImg2, title: "Advanced Manufacturing Technologies" },
  ];

  return (
    <>
      {/* ✅ SEO Component */}
      <SEO {...seoData} />

      <div className="webinars-container">
        {/* Hero Section */}
        <HeroSection
          titleLines={[{ text: "Webinars & Recorded Sessions" }]}
          buttonText="Explore"
          backgroundImage={HeroSectionBackground}
          overlayColor="linear-gradient(267deg, rgba(0, 0, 0, 0.7) 0%, rgba(62, 183, 187, 1) 100%)"
          backgroundPosition="20% 50%"
        />

        {/* Content Section */}
        <section className="webinars-content">
          <h2
            className="webinar-heading webinar-fade"
            style={{ transitionDelay: "0.1s" }}
          >
            UPICON Webinars
          </h2>
          <h3
            className="webinar-subheading webinar-fade"
            style={{ transitionDelay: "0.2s" }}
          >
            Webinars & Recorded Sessions
          </h3>
          <p
            className="webinar-para webinar-fade"
            style={{ transitionDelay: "0.3s" }}
          >
            Explore our collection of educational webinars and recorded sessions
            covering various topics.
          </p>

          {/* Cards */}
          <div className="webinar-cards">
            {cards.map((card, index) => (
              <div
                className="webinar-card webinar-fade"
                key={index}
                style={{ transitionDelay: `${0.4 + index * 0.3}s` }}
              >
                <img src={card.img} alt={card.title} />
                <h3 className="card-heading">{card.title}</h3>
                <button
                  className="view-more-btn"
                  onClick={() => navigate("/coming-soon")}
                >
                  View More
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default UPICONWebinars;
