import React, { useState, useEffect } from "react";
import "./DInitiatives.css";
import { getInitiatives, IMAGE_PATH } from "../../api/apiService";
import Footer from "../../components/Footer/Footer";
import HeroSection from "../../components/HeroSection/HeroSection";
import HeroSectionBackground from "./Initiative.bee859e9efcdcfa7bd87.jpg";
import SEO from "../../SEO/SEO";

const ITEMS_PER_PAGE = 12;

const stripHTML = (html) => {
  const tmp = document.createElement("div");
  tmp.innerHTML = html;
  return tmp.textContent || tmp.innerText || "";
};

const Initiatives = () => {
  const [data, setData] = useState([]);
  const [meta, setMeta] = useState({
    meta_title: "UPICON Initiatives",
    meta_description:
      "Explore development initiatives by UP Industrial Consultants Limited.",
  });
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(true);
  const [loadMoreLoading, setLoadMoreLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const fetchInitiatives = async (newOffset = 0, append = false) => {
    try {
      if (!append) setLoading(true);

      const res = await getInitiatives("All", newOffset);
      const contents = res?.data || [];

      // ✅ Save meta info from backend (if provided)
      if (res?.meta_title || res?.meta_description) {
        setMeta({
          meta_title: res.meta_title || "UPICON Initiatives",
          meta_description:
            res.meta_description ||
            "Explore development initiatives by UP Industrial Consultants Limited.",
        });
      }

      if (res?.message && !/records\s+fetched/i.test(res.message))
        setMessage(res.message);

      if (!Array.isArray(contents) || contents.length === 0) {
        setHasMore(false);
        if (!append) setData([]);
      } else {
        const mapped = contents.map((item, i) => ({
          id: item.id ?? `${newOffset}-${i}`,
          title: item.title || "Untitled",
          meta_title: item.meta_title || item.title || "Untitled",
          meta_description:
            item.meta_description ||
            stripHTML(item.description)?.slice(0, 160) ||
            "UPICON initiative details.",
          image:
            item.image && item.image !== "default.png"
              ? `${IMAGE_PATH}initiatives/${item.image}`
              : "https://via.placeholder.com/400x250?text=No+Image",
          description: stripHTML(
            item.description || item.details || "No description available."
          ),
          slug: (item.title || "untitled")
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)/g, ""),
        }));

        setData((prev) => (append ? [...prev, ...mapped] : mapped));
        setHasMore(contents.length === ITEMS_PER_PAGE);
      }
    } catch (err) {
      setError("Failed to load initiatives. Please try again later.");
    } finally {
      setLoading(false);
      setLoadMoreLoading(false);
    }
  };

  useEffect(() => {
    fetchInitiatives(0, false);
  }, []);

  const handleLoadMore = () => {
    const newOffset = offset + ITEMS_PER_PAGE;
    setOffset(newOffset);
    setLoadMoreLoading(true);
    fetchInitiatives(newOffset, true);
  };

  const handleReadMore = (item) => {
    const url = `/initiatives/${item.slug}`;
    // window.open(url, "_blank");
    window.open(`/${item.slug}`, "_blank");

  };

  return (
    <>
      {/* ✅ Dynamic SEO from backend meta fields */}
      <SEO
        title={meta.meta_title}
        description={meta.meta_description}
        canonical="https://upicon.in/initiatives"
        url="https://upicon.in/initiatives"
        image="https://upicon.in/og-image.jpg"
        type="webpage"
      />

      <HeroSection
        titleLines={[{ text: "Initiatives" }]}
        buttonText="Explore"
        backgroundImage={HeroSectionBackground}
        overlayColor="linear-gradient(267deg, rgba(0, 0, 0, 0.7) 0%, rgba(62, 183, 187, 1) 100%)"
        backgroundPosition="20% 60%"
      />

      {/* Rest UI remains same */}
      <div className="initiatives-container">
        <h2 className="initiatives-heading">Our Initiatives</h2>

        {message && (
          <div className="initiatives-message success">{message}</div>
        )}
        {error && <div className="initiatives-message error">{error}</div>}

        {loading && data.length === 0 && (
          <div className="initiatives-loader">
            <div className="loader"></div>
            <p>Loading...</p>
          </div>
        )}

        {!loading && data.length > 0 && (
          <div className="initiatives-grid">
            {data.map((item) => (
              <div key={item.id} className="initiative-card fade-in">
                <img
                  src={item.image}
                  alt={item.title}
                  className="initiative-img"
                  onError={(e) =>
                    (e.target.src =
                      "https://via.placeholder.com/400x250?text=Image+Unavailable")
                  }
                />
                <div className="initiative-content">
                  <h3 className="initiative-title">{item.title}</h3>
                  <p className="initiative-description">
                    {item.description.length > 100
                      ? `${item.description.slice(0, 100)}...`
                      : item.description}
                  </p>
                  <span
                    className="read-more-link"
                    onClick={() => handleReadMore(item)}
                  >
                    Read More
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && hasMore && (
          <div style={{ textAlign: "center", marginTop: "2rem" }}>
            <button
              className="load-more-btn"
              onClick={handleLoadMore}
              disabled={loadMoreLoading}
            >
              {loadMoreLoading ? <div className="spinner"></div> : "Load More"}
            </button>
          </div>
        )}
      </div>

      <Footer />
    </>
  );
};

export default Initiatives;
