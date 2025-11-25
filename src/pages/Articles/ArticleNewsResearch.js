import React, { useState, useEffect } from "react";
import "./ArticleNewsResearch.css";
import {
  getContents,
  getContentCategory,
  IMAGE_PATH,
} from "../../api/apiService";
import SEO from "../../SEO/SEO";

const ITEMS_PER_PAGE = 12;

const normalizeKey = (str = "") =>
  str
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "_")
    .replace(/[^a-z0-9_]/g, "");

const getTagColor = (key) => {
  const palette = [
    "#06b6d4",
    "#10b981",
    "#44b09e",
    "#e68021",
    "#ef4444",
    "#f43f5e",
    "#f97316",
    "#3b82f6",
    "#8b5cf6",
  ];
  if (!key) return "#6b7280";
  let sum = 0;
  for (let i = 0; i < key.length; i++) sum += key.charCodeAt(i);
  return palette[sum % palette.length];
};

/**
 * stripHTML - safe HTML to plain-text converter (browser + SSR safe).
 */
const stripHTML = (html) => {
  if (!html) return "";
  try {
    if (typeof document !== "undefined") {
      const tmp = document.createElement("div");
      tmp.innerHTML = html;
      return tmp.textContent || tmp.innerText || "";
    }
    return String(html).replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
  } catch (e) {
    return String(html).replace(/<[^>]*>/g, "").trim();
  }
};

const ArticleNewsResearch = () => {
  const [filters, setFilters] = useState(["All"]);
  const [filter, setFilter] = useState("All");
  const [data, setData] = useState([]);
  const [displayData, setDisplayData] = useState([]);
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isMobile, setIsMobile] = useState(typeof window !== "undefined" ? window.innerWidth <= 768 : false);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    let mounted = true;
    const fetchCategories = async () => {
      try {
        const res = await getContentCategory();
        const arr = res?.data || [];
        const names = arr
          .map((c) => c.name || c.category_name || c.category || "")
          .filter(Boolean);
        const unique = Array.from(new Set(["All", ...names]));
        if (mounted) setFilters(unique);
      } catch (err) {
        console.error("Error fetching categories:", err);
      }
    };
    fetchCategories();
    return () => (mounted = false);
  }, []);

  const fetchContents = async (
    selectedCategory = "All",
    newOffset = 0,
    append = false
  ) => {
    try {
      if (!append) {
        setLoading(true);
        setMessage("");
        setError("");
      }
      const res = await getContents(selectedCategory, newOffset);

      if (res?.message && !/records\s+fetched/i.test(res.message)) {
        setMessage(res.message);
      } else {
        setMessage("");
      }

      const contents = res?.data || [];
      if (!Array.isArray(contents) || contents.length === 0) {
        if (!append) {
          setData([]);
          setDisplayData([]);
        }
        setHasMore(false);
      } else {
        const mapped = contents.map((item, index) => {
          const type = item.category_name || item.category || item.type || "General";
          const title = item.title || item.name || "Untitled";

          // Use backend slug if present, otherwise generate one
          const slug =
            item.slug ||
            title
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/(^-|-$)/g, "");

          // Safe plain-text snippet for card preview
          const shortText = stripHTML(item.description || item.details || "").substring(0, 120);

          return {
            id: item.id ?? `${newOffset}-${index}`,
            type,
            _typeKey: normalizeKey(type),
            title,
            slug,
            img:
              item.image && item.image.trim() !== "" && item.image !== "default.png"
                ? `${IMAGE_PATH}contents/${item.image}`
                : `${IMAGE_PATH}contents/default.png`,
            description: item.description || item.details || "No description available.",
            shortText, // plain text snippet for previews
            link: item.link || item.url || "",
            meta_title: item.meta_title || title,
            meta_description: (item.meta_description && String(item.meta_description).trim()) || shortText,
          };
        });

        setData((prev) => (append ? [...prev, ...mapped] : mapped));
        setDisplayData((prev) => (append ? [...prev, ...mapped] : mapped));
        setHasMore(contents.length === ITEMS_PER_PAGE);
      }
    } catch (err) {
      console.error("Error fetching contents:", err);
      setError("Failed to load contents. Please try again.");
      setHasMore(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setOffset(0);
    setHasMore(true);
    setData([]);
    setDisplayData([]);
    fetchContents(filter, 0, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

  const handleLoadMore = () => {
    const newOffset = offset + ITEMS_PER_PAGE;
    setOffset(newOffset);
    fetchContents(filter, newOffset, true);
  };

  // Read more behaviour: news with external links open external; others open internal route by slug
  const handleReadMore = (item) => {
    if ((item.type || "").toLowerCase() === "news" && item.link) {
      window.open(item.link, "_blank", "noopener,noreferrer");
    } else {
      window.open(`/${encodeURIComponent(item.slug)}`, "_blank", "noopener,noreferrer");
    }
  };

  const renderSkeletons = () => {
    const skeletonCount = isMobile ? 2 : 4;
    return (
      <div className="anr-grid">
        {Array.from({ length: skeletonCount }).map((_, i) => (
          <div key={i} className="anr-card skeleton">
            <div className="anr-img skeleton-img" />
            <div className="anr-content">
              <div className="skeleton-line short" />
              <div className="skeleton-line" />
              <div style={{ height: 12 }} />
              <div className="skeleton-btn" />
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="anr-container">
      {/* SEO for the listing page */}
      <SEO
        title="Articles, News & Research | UPICON"
        description="Explore latest articles, news, research reports and updates curated by UP Industrial Consultants Limited."
        canonical="https://upicon.in/articles"
        url="https://upicon.in/articles"
        image="https://upicon.in/og-image.jpg"
      />

      {isMobile ? (
        <div className="mobile-select-wrap">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="anr-mobile-select"
          >
            {filters.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </div>
      ) : (
        <div className="anr-filters">
          {filters.map((btn) => (
            <button
              key={btn}
              className={`anr-btn ${filter === btn ? "active" : ""}`}
              onClick={() => setFilter(btn)}
            >
              {btn}
            </button>
          ))}
        </div>
      )}

      {message && <div className="anr-message success-msg">{message}</div>}
      {error && <div className="anr-message error-msg">{error}</div>}

      {loading && data.length === 0 && renderSkeletons()}

      {!loading && displayData.length > 0 && (
        <div className="anr-grid">
          {displayData.map((item) => (
            <div key={item.id} className="anr-card fade-in">
              <span
                className="anr-tag"
                style={{ backgroundColor: getTagColor(item._typeKey) }}
                title={item.type}
              >
                {item.type}
              </span>

              <img
                src={item.img}
                alt={item.title}
                className="anr-img"
                onError={(e) => (e.target.src = `${IMAGE_PATH}contents/default.png`)}
              />

              <div className="anr-content">
                <h3>{item.title}</h3>

                {/* Use plain-text snippet (safe for preview + better SEO) */}
                <p className="anr-desc">{item.shortText || "No description available."}...</p>

                <button
                  className="read-btn"
                  onClick={() => handleReadMore(item)}
                >
                  Read More
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && displayData.length === 0 && !error && (
        <p className="anr-message">{message || "No content available."}</p>
      )}

      {!loading && hasMore && (
        <div style={{ textAlign: "center", marginTop: "2rem" }}>
          <button className="read-btn load-more" onClick={handleLoadMore}>
            Load More
          </button>
        </div>
      )}

      {loading && data.length > 0 && (
        <p style={{ textAlign: "center", marginTop: 12 }}>Loading...</p>
      )}
    </div>
  );
};

export default ArticleNewsResearch;
