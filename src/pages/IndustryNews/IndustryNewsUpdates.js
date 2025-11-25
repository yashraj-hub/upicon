import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import HeroSection from "../../components/HeroSection/HeroSection";
import HeroSectionBackground from "../../assets/Industry/Industry.png";
import Footer from "../../components/Footer/Footer";
import SEO from "../../SEO/SEO";
import "./IndustryNewsUpdates.css";
import { getContents, IMAGE_PATH } from "../../api/apiService";

const ITEMS_PER_PAGE = 8;

const IndustryNewsUpdates = () => {
  const navigate = useNavigate();

  // ✅ SEO
  const seoData = {
    title: "Industry News & Updates | UP Industrial Consultants Limited",
    description:
      "Stay updated with the latest industrial news and developments in India. Read insights on manufacturing, energy, policy changes, and economic growth — curated by UPICON.",
    keywords:
      "industry news, industrial updates, UPICON news, manufacturing sector, energy sector, economic growth India, privatization, industrial policy, budget 2024, maha kumbh preparations",
    author: "UP Industrial Consultants Limited",
    ogTitle: "Industry News & Updates | UPICON",
    ogDescription:
      "Explore UPICON’s latest industry news and updates covering manufacturing, technology, infrastructure, and economic growth in India.",
    ogImage:
      "https://images.pexels.com/photos/159751/book-address-book-learning-learn-159751.jpeg",
    ogUrl: "https://www.upicon.in/industry-news-updates",
    canonical: "https://www.upicon.in/industry-news-updates",
  };

  // ✅ States
  const [cards, setCards] = useState([]);
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // ✅ Fetch Industry News
  const fetchIndustryNews = async (newOffset = 0, append = false) => {
    try {
      if (!append) {
        setLoading(true);
        setError("");
        setMessage("");
      }

      const res = await getContents("Industry News", newOffset);

      if (res?.message && !/records\s+fetched/i.test(res.message)) {
        setMessage(res.message);
      } else {
        setMessage("");
      }

      const items = res?.data || [];
      if (!Array.isArray(items) || items.length === 0) {
        setHasMore(false);
        if (!append) setCards([]);
        return;
      }

      const mapped = items.map((item, index) => ({
        id: item.id ?? `${newOffset}-${index}`,
        title: item.title || "Untitled",
        img:
          item.image && item.image.trim() !== ""
            ? `${IMAGE_PATH}contents/${item.image}`
            : `${IMAGE_PATH}contents/default.png`,
        description:
          item.description || item.details || "No description available.",
        slug:
          item.slug ||
          (item.title || "")
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)/g, ""),
      }));

      setCards((prev) => (append ? [...prev, ...mapped] : mapped));
      setHasMore(items.length === ITEMS_PER_PAGE);
    } catch (err) {
      console.error("Error fetching Industry News:", err);
      setError("Failed to load Industry News. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setOffset(0);
    fetchIndustryNews(0, false);
  }, []);

  const handleLoadMore = () => {
    const newOffset = offset + ITEMS_PER_PAGE;
    setOffset(newOffset);
    fetchIndustryNews(newOffset, true);
  };

  const handleViewMore = (slug) => {
    window.open(`/${encodeURIComponent(slug)}`, "_blank", "noopener,noreferrer");
  };

  // ✅ Skeleton Loader
  const renderSkeletons = () => (
    <div className="in-grid">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="in-card skeleton">
          <div className="in-img skeleton-img" />
          <div className="in-content">
            <div className="skeleton-line short" />
            <div className="skeleton-line" />
            <div className="skeleton-btn" />
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <>
      <SEO {...seoData} />
      <div className="industry-container">
        <HeroSection
          titleLines={[{ text: "Industry News & Updates" }]}
          buttonText="Explore"
          backgroundImage={HeroSectionBackground}
          overlayColor="linear-gradient(267deg, rgba(0, 0, 0, 0.7) 0%, rgba(62, 183, 187, 1) 100%)"
          backgroundPosition="20% 50%"
        />

        <section className="industry-content">
          <h2 className="industry-heading">Latest Updates</h2>
          <h3 className="industry-subheading">Industry News & Updates</h3>
          <p className="industry-para">
            The industrial landscape is constantly evolving, driven by
            technological advancements, policy changes, and market dynamics. In
            recent times, various industries, including manufacturing,
            technology, infrastructure, and energy, have witnessed significant
            developments that are shaping the global economy. Here are the
            latest industry news and updates:
          </p>

          {message && <p className="in-message success-msg">{message}</p>}
          {error && <p className="in-message error-msg">{error}</p>}

          {loading && cards.length === 0 && renderSkeletons()}

          {!loading && cards.length > 0 && (
            <div className="in-grid">
              {cards.map((card) => (
                <div key={card.id} className="in-card fade-in">
                  <img
                    src={card.img}
                    alt={card.title}
                    className="in-img"
                    onError={(e) =>
                      (e.target.src = `${IMAGE_PATH}contents/default.png`)
                    }
                  />
                  <div className="in-content">
                    <h3>{card.title}</h3>
                    <div
                      className="in-desc"
                      dangerouslySetInnerHTML={{
                        __html:
                          card.description || "No description available.",
                      }}
                    ></div>
                    <button
                      className="in-btn"
                      onClick={() => handleViewMore(card.slug)}
                    >
                      Read More
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {!loading && cards.length === 0 && !error && (
            <p className="in-message">
              {message || "No Industry News available."}
            </p>
          )}

          {!loading && hasMore && cards.length > 0 && (
            <div style={{ textAlign: "center", marginTop: "2rem" }}>
              <button className="in-btn load-more" onClick={handleLoadMore}>
                Load More
              </button>
            </div>
          )}

          {loading && cards.length > 0 && (
            <p style={{ textAlign: "center", marginTop: 12 }}>Loading...</p>
          )}
        </section>
      </div>
      <Footer />
    </>
  );
};

export default IndustryNewsUpdates;
