import React, { useEffect, useState, useRef } from "react";
import { getHomeInitiatives, IMAGE_PATH } from "../../api/apiService";
import { NavLink } from "react-router-dom";
import "./Initiatives.css";

const Initiatives = () => {
  const [cardsData, setCardsData] = useState([]);
  const [message, setMessage] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerPage, setCardsPerPage] = useState(4);
  const [isSliderEnabled, setIsSliderEnabled] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const cardsWrapperRef = useRef(null);

  const touchStartX = useRef(0);

  useEffect(() => {
    const fetchInitiatives = async () => {
      try {
        setLoading(true);
        const response = await getHomeInitiatives();

        if (response?.message) setMessage(response.message);

        if (Array.isArray(response?.data)) setCardsData(response.data);
        else if (Array.isArray(response)) setCardsData(response);
        else setCardsData([]);
      } catch (err) {
        console.error("❌ Error fetching initiatives:", err);
        setError("Error fetching data. Check console for details.");
      } finally {
        setLoading(false);
      }
    };

    fetchInitiatives();

    const handleResize = () => {
      if (window.innerWidth <= 768) {
        setCardsPerPage(1);
        setIsSliderEnabled(true);
      } else if (window.innerWidth <= 1024) {
        setCardsPerPage(2);
        setIsSliderEnabled(true);
      } else {
        setCardsPerPage(4);
        setIsSliderEnabled(false);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const totalPages = Math.max(1, Math.ceil(cardsData.length / cardsPerPage)); // at least 1 to avoid div/0

  // helper to safely change page with wrap-around
  const goToIndex = (newIndex) => {
    if (totalPages <= 0) return;
    setCurrentIndex(((newIndex % totalPages) + totalPages) % totalPages);
  };

  const next = () => goToIndex((currentIndex + 1) % totalPages);
  const prev = () => goToIndex((currentIndex - 1 + totalPages) % totalPages);

  const start = currentIndex * cardsPerPage;
  const currentCards = isSliderEnabled
    ? cardsData.slice(start, start + cardsPerPage)
    : cardsData.slice(0, 4);

  /** Reveal animation: add `.initi-card-visible` to each card after mount */
  useEffect(() => {
    if (!cardsWrapperRef.current) return;
    const cards = Array.from(cardsWrapperRef.current.querySelectorAll(".initi-card"));
    // reset
    cards.forEach((c) => {
      c.classList.remove("initi-card-visible");
      // ensure starting opacity 0
      c.style.opacity = "0";
      c.style.transform = "translateY(20px)";
    });

    // stagger reveal
    cards.forEach((card, i) => {
      const t = setTimeout(() => {
        card.classList.add("initi-card-visible");
        card.style.opacity = "";
        card.style.transform = "";
      }, i * 120);
      // cleanup if needed later
      return () => clearTimeout(t);
    });
  }, [currentCards]);

  /** Auto slide every 5 seconds (stable interval) */
  useEffect(() => {
    if (!isSliderEnabled) return;
    if (totalPages <= 1) return;

    const id = setInterval(() => {
      // use functional update to avoid stale closure
      setCurrentIndex((prev) => (prev + 1) % totalPages);
    }, 5000);

    return () => clearInterval(id);
  }, [isSliderEnabled, totalPages]);

  const handleReadMore = (card) => {
    const slug = (card.title || "untitled")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    window.open(`/${slug}`, "_blank");
  };

  return (
    <section className="initiatives-section">
      <div className="initi-overlay"></div>

      <div className="initi-content">
        <div className="initi-top-row">
          <h2 className="initi-heading">Featured Initiatives</h2>
          <NavLink
            style={{ textDecoration: "none" }}
            to="initiatives"
            className="initi-view-btn"
          >
            View All
          </NavLink>
        </div>

        <h3 className="initi-subheading">
          UPICON: Various Initiatives for Diverse Benefits
        </h3>
        <p className="initi-highlight">
          We trained over 4 Lakh people in past year under various schemes!
        </p>
        <p className="initi-description">
          These programs aim to provide skills and knowledge to enhance the latent talents of
          potential entrepreneurs. UPICON has played a crucial role in training underprivileged
          individuals, including micro-entrepreneurs and women. The organization has been
          actively involved in building micro-entrepreneurial ecosystems, offering skills training,
          promoting banking inclusion, and supporting initiatives such as VSSY, ODOP,
          Jal Jeevan Mission, World Bank - RAMP, and more.
        </p>

        {!loading && cardsData.length === 0 && message && (
          <div className="initi-message-box">
            <p className="initi-message-text">{message}</p>
          </div>
        )}
      </div>

      {!loading && cardsData.length > 0 && (
        <div className="initi-slider-section">
          {error && <p className="error-text">{error}</p>}

          <div className="initi-slider-container">
            <div
              className="initi-cards-wrapper"
              ref={cardsWrapperRef}
              onTouchStart={(e) => (touchStartX.current = e.touches[0].clientX)}
              onTouchEnd={(e) => {
                const diff = e.changedTouches[0].clientX - touchStartX.current;
                if (diff > 50) prev();
                else if (diff < -50) next();
              }}
            >
              {currentCards.map((card, index) => (
                <div className="initi-card" key={`${card.id || index}-${currentIndex}`}>
                  <div
                    className="initi-card-header"
                    style={{
                      backgroundImage: `url(${IMAGE_PATH}initiatives/${card.image})`,
                    }}
                  ></div>

                  <div className="initi-card-content">
                    <p
                      className="initi-card-text"
                      dangerouslySetInnerHTML={{
                        __html: `<span class="initi-card-heading">${card.title}</span> ${
                          card.description || card.details || "No description available."
                        }`,
                      }}
                    />

                    <div className="initi-card-footer">
                      <button
                        className="initi-read-more"
                        onClick={() => handleReadMore(card)}
                      >
                        Read More
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {isSliderEnabled && (
              <div className="initi-dots-container">
                {Array.from({ length: totalPages }).map((_, i) => (
                  <span
                    key={i}
                    className={`initi-dot ${i === currentIndex ? "active" : ""}`}
                    onClick={() => goToIndex(i)}
                  ></span>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {loading && (
        <div className="loader-container">
          <div className="loader"></div>
          <p>Loading initiatives...</p>
        </div>
      )}

      <div className="inithide"></div>
    </section>
  );
};

export default Initiatives;
