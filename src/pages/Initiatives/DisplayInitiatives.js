import React, { useEffect, useState } from "react";
import { useParams, useLocation } from "react-router-dom";
import { getInitiatives, IMAGE_PATH } from "../../api/apiService";
import "./DisplayInitiatives.css";
import Footer from "../../components/Footer/Footer";
import SEO from "../../SEO/SEO"; // <-- ADDED SEO

// Helper: strips HTML safely (works when `document` is unavailable)
const stripHTML = (html) => {
  if (!html) return "";
  // Use DOM when available for correct decoding of entities
  if (typeof document !== "undefined") {
    const tmp = document.createElement("div");
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || "";
  }
  // Fallback for SSR / non-DOM environments
  return String(html).replace(/<[^>]*>/g, "");
};

const DisplayInitiatives = () => {
  const { slug } = useParams();
  const { state } = useLocation();
  const [content, setContent] = useState(state?.data || null);
  const [loading, setLoading] = useState(!state?.data);

  useEffect(() => {
    const fetchData = async () => {
      if (content) return;

      try {
        const res = await getInitiatives();

        if (Array.isArray(res?.data)) {
          const makeSlug = (str) =>
            str?.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

          const found = res.data.find(
            (item) => makeSlug(item.title) === makeSlug(decodeURIComponent(slug))
          );

          if (found) setContent(found);
        }
      } catch (err) {
        console.error("Error fetching initiative:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [slug, content]);

  if (loading)
    return (
      <div className="display-loading">
        <div className="spinner"></div>
      </div>
    );

  if (!content)
    return (
      <div className="display-loading">
        <p>Initiative not found.</p>
      </div>
    );

  return (
    <>
      {/* 🔥 Dynamic SEO for Single Initiative */}
      <SEO
        title={content.meta_title || content.title || "UPICON Initiative"}
        description={
          content.meta_description ||
          stripHTML(content.description)?.substring(0, 160) ||
          "UPICON initiative details and project information."
        }
        keywords={`UPICON, initiatives, ${content.meta_keyword}`}
        canonical={`https://upicon.in/initiatives/${slug}`}
        url={`https://upicon.in/initiatives/${slug}`}
        image={
          content.image
            ? content.image.startsWith("http")
              ? content.image
              : `${IMAGE_PATH}initiatives/${content.image}`
            : "https://upicon.in/og-image.jpg"
        }
        type="article"
        schema={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: content.title,
          description:
            content.meta_description ||
            stripHTML(content.description)?.substring(0, 160) ||
            "",
          image:
            content.image && (content.image.startsWith("http")
              ? content.image
              : `${IMAGE_PATH}initiatives/${content.image}`),
          author: {
            "@type": "Organization",
            name: "UP Industrial Consultants Limited",
          },
          publisher: {
            "@type": "Organization",
            name: "UPICON",
          },
        }}
      />

      <div className="display-page">
        <div className="display-wrapper">
          <div className="display-image-container fade-in">
            <img
              src={
                content.image
                  ? content.image.startsWith("http")
                    ? content.image
                    : `${IMAGE_PATH}initiatives/${content.image}`
                  : "https://via.placeholder.com/1200x500?text=Image+Unavailable"
              }
              alt={content.title}
              className="display-image"
            />
            <div className="overlay"></div>
            <h1 className="display-title fade-in">{content.title}</h1>
          </div>

          <div
            className="display-description fade-in"
            dangerouslySetInnerHTML={{
              __html:
                content.description ||
                content.long_description ||
                "<p>No description available.</p>",
            }}
          />
        </div>
      </div>

      <Footer />
    </>
  );
};

export default DisplayInitiatives;
