import React, { useEffect, useState, useRef } from "react";
import "./News.css";
import { getHomeContents, IMAGE_PATH } from "../../api/apiService";
import { Link } from "react-router-dom";

const News = () => {
  const [cardsData, setCardsData] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerPage, setCardsPerPage] = useState(4);
  const [fade, setFade] = useState("home-news-fade-in");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [viewport, setViewport] = useState("desktop"); // mobile | tablet | desktop

  const touchStartX = useRef(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await getHomeContents();

        if (response?.message) setMessage(response.message);

        const dataArray = Array.isArray(response?.data)
          ? response.data
          : Array.isArray(response)
          ? response
          : [];

        if (dataArray.length > 0) {
          const mapped = dataArray.map((item, index) => ({
            id: item.id || index,
            category: item.category_name || item.category || "News",
            title: item.title || item.name || "Untitled",
            slug:
              item.slug ||
              (item.title || item.name || "untitled")
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/(^-|-$)/g, ""),
            img:
              item.image &&
              item.image.trim() !== "" &&
              item.image !== "default.png"
                ? `${IMAGE_PATH}contents/${item.image}`
                : `${IMAGE_PATH}contents/default.png`,
            description:
              item.description || item.details || "No description available.",
          }));
          setCardsData(mapped);
        } else {
          setCardsData([]);
        }
      } catch (err) {
        setMessage("Failed to fetch news");
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    const updateViewport = () => {
      const width = window.innerWidth;
      if (width <= 768) {
        setViewport("mobile");
        setCardsPerPage(1);
      } else if (width <= 1024) {
        setViewport("tablet");
        setCardsPerPage(2);
        setCurrentIndex(0);
      } else {
        setViewport("desktop");
        setCardsPerPage(4);
        setCurrentIndex(0);
      }
    };

    updateViewport();
    window.addEventListener("resize", updateViewport);
    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  const totalPages = Math.ceil(cardsData.length / cardsPerPage);

  const next = () => {
    setFade("home-news-fade-out");
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % totalPages);
      setFade("home-news-fade-in");
    }, 200);
  };

  const prev = () => {
    setFade("home-news-fade-out");
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + totalPages) % totalPages);
      setFade("home-news-fade-in");
    }, 200);
  };

  // Auto-slide every 5 seconds (mobile only)
  useEffect(() => {
    if (viewport !== "mobile") return;
    if (totalPages <= 1) return;

    const interval = setInterval(() => {
      next();
    }, 5000);

    return () => clearInterval(interval);
  }, [viewport, totalPages]);

  // Swipe handling
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (diff > 50) prev();
    else if (diff < -50) next();
  };

  let displayCards = [];
  if (viewport === "mobile") {
    const safeIndex = Math.min(currentIndex, totalPages - 1);
    const start = safeIndex * cardsPerPage;
    displayCards = cardsData.slice(start, start + cardsPerPage);
  } else {
    displayCards = cardsData.slice(0, cardsPerPage);
  }

  const getTagColor = (category) => {
    switch (category?.toLowerCase()) {
      case "news":
        return "#44b09e";
      case "article":
        return "#e68021";
      case "research":
        return "#007bff";
      default:
        return "#6c757d";
    }
  };

  const handleReadMore = (item) => {
    window.open(`/${item.slug}`, "_blank");
  };

  if (loading) {
    return (
      <section className="home-news-section loader-wrapper">
        <span className="loader"></span>
      </section>
    );
  }

  return (
    <section className="home-news-section">
      <div className="home-news-content">
        <div className="home-news-top-row">
          <h2 className="home-news-heading">Updated News</h2>
          <Link
            to="/articles"
            className="home-news-view-btn"
            style={{ textDecoration: "none" }}
          >
            View All
          </Link>
        </div>
        <h3 className="home-news-subheading">UPICON Latest</h3>
        <p className="home-news-highlight">
          When we were engaging people to participate in transformative training
          sessions under programs like RAMP, VSSY, CM YUVA Udyami Vikas
          Abhiyaan, Mission Shakti, ZED, ESG, Handicraft, and more, the media
          documented our impactful moments. Reflecting on these experiences
          fills us with pride. This section highlights UPICON's media coverage,
          emphasizing the recognition we've received for our significant
          contributions to the state's industrial landscape.
        </p>
      </div>

      <div className="home-news-slider-section">
        <div className={`home-news-slider-container ${fade}`}>
          <div
            className={`home-news-cards-wrapper ${
              viewport === "mobile" ? "mobile-slider" : "grid-wrapper"
            }`}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {displayCards.length > 0 ? (
              displayCards.map((card) => (
                <div className="home-news-card" key={card.id}>
                  <div
                    className="home-news-card-header"
                    style={{ backgroundImage: `url(${card.img})` }}
                  >
                    {card.category && (
                      <span
                        className="home-news-tag"
                        style={{ backgroundColor: getTagColor(card.category) }}
                      >
                        {card.category}
                      </span>
                    )}
                  </div>

                  <div className="home-news-card-content">
                    <h3 className="home-news-card-heading">{card.title}</h3>
                    <p
                      className="home-news-card-paragraph"
                      dangerouslySetInnerHTML={{ __html: card.description }}
                    />
                  </div>

                  <div className="home-news-card-footer">
                    <span
                      className="home-news-readmore-text"
                      onClick={() => handleReadMore(card)}
                    >
                      Read more
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <p>No news available</p>
            )}
          </div>
        </div>

        {/* DOTS */}
        {viewport === "mobile" && cardsData.length > 0 && (
          <div className="home-news-dots-container">
            {Array.from({ length: totalPages }, (_, index) => (
              <span
                key={index}
                className={`home-news-dot ${
                  currentIndex === index ? "active" : ""
                }`}
                onClick={() => setCurrentIndex(index)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default News;
