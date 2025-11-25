import React, { useEffect, useState } from "react";
import { useParams, useLocation } from "react-router-dom";
import {
  getContents,
  getInitiatives,
  IMAGE_PATH,
  BASE_URL,
} from "../../api/apiService";

import "./Display.css";
import Footer from "../../components/Footer/Footer";
import SEO from "../../SEO/SEO";

/**
 * Safe HTML → text converter
 */
const stripHTML = (html) => {
  if (!html) return "";
  try {
    if (typeof document !== "undefined") {
      const tmp = document.createElement("div");
      tmp.innerHTML = html;
      return tmp.textContent || tmp.innerText || "";
    }
    return html.replace(/<[^>]+>/g, "");
  } catch {
    return html.replace(/<[^>]+>/g, "");
  }
};

/**
 * NEW: Fetch ALL articles until backend has no more pages.
 * FIXES slug mismatch problem.
 */
const fetchAllArticles = async () => {
  let all = [];
  let offset = 0;
  const limit = 12;
  let hasMore = true;

  while (hasMore) {
    const res = await getContents("All", offset);
    const list = Array.isArray(res?.data) ? res.data : [];

    if (list.length === 0) {
      hasMore = false;
    } else {
      all = [...all, ...list];
      offset += limit;
    }
  }

  return all;
};

export default function Display() {
  const { slug } = useParams();
  const location = useLocation();
  const decodedSlug = decodeURIComponent(slug || "");

  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        let found = null;

        // ----------------------------------------------------
        // 1) Load ALL articles (fixed)
        // ----------------------------------------------------
        let articles = await fetchAllArticles();

        const foundArticle = articles.find(
          (item) => String(item.slug) === decodedSlug
        );

        if (foundArticle) {
          found = {
            type: "article",
            title: foundArticle.title,
            description:
              foundArticle.description ||
              foundArticle.details ||
              "<p>No description available.</p>",
            image:
              foundArticle.image && foundArticle.image !== "default.png"
                ? `${IMAGE_PATH}contents/${foundArticle.image}`
                : "https://via.placeholder.com/1200x500?text=No+Image",
            meta_title: foundArticle.meta_title || foundArticle.title,
            meta_description:
              foundArticle.meta_description ||
              stripHTML(foundArticle.description).slice(0, 160),
            meta_keyword: foundArticle.meta_keyword || "",
          };
        }

        // ----------------------------------------------------
        // 2) Check Initiatives if not found in articles
        // ----------------------------------------------------
        if (!found) {
          const initRes = await getInitiatives();
          let initiatives = Array.isArray(initRes?.data)
            ? initRes.data
            : [];

          const makeSlug = (t) =>
            t?.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

          const foundIni = initiatives.find(
            (item) => makeSlug(item.title) === decodedSlug
          );

          if (foundIni) {
            found = {
              type: "initiative",
              title: foundIni.title,
              description:
                foundIni.description ||
                foundIni.details ||
                "<p>No description available.</p>",
              image:
                foundIni.image && foundIni.image !== "default.png"
                  ? `${IMAGE_PATH}initiatives/${foundIni.image}`
                  : "https://via.placeholder.com/1200x500?text=No+Image",
              meta_title: foundIni.meta_title || foundIni.title,
              meta_description:
                foundIni.meta_description ||
                stripHTML(foundIni.description).slice(0, 160),
              meta_keyword: foundIni.meta_keyword || "",
            };
          }
        }

        setContent(found);
      } catch (err) {
        console.error("Display Load Error:", err);
        setContent(null);
      } finally {
        setLoading(false);
      }
    };

    fetchContent();
  }, [decodedSlug]);

  if (loading)
    return (
      <div className="display-loading">
        <div className="spinner" />
      </div>
    );

  if (!content)
    return (
      <div className="display-loading">
        <p>Content not found.</p>
      </div>
    );

  return (
    <>
      <SEO
        title={content.meta_title}
        description={content.meta_description}
        keywords={content.meta_keyword}
        canonical={`${BASE_URL}${location.pathname}`}
        url={`${BASE_URL}${location.pathname}`}
        image={content.image}
        type="article"
      />

      <div className="display-page">
        <div className="display-wrapper">
          <div className="display-image-container fade-in">
            <img
              src={content.image}
              alt={content.title}
              className="display-image"
            />
            <div className="overlay" />
            <h1 className="display-title fade-in">{content.title}</h1>
          </div>

          <div
            className="display-description fade-in"
            dangerouslySetInnerHTML={{ __html: content.description }}
          />
        </div>
      </div>

      <Footer />
    </>
  );
}
