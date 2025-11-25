import React, { useEffect, useState } from "react";
import { getContents, IMAGE_PATH } from "../../api/apiService";
import "./Test.css";

export default function Test() {
  const [contents, setContents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchContents = async () => {
      try {
        const data = await getContents();
        console.log("✅ CONTENTS DATA:", data);
        setContents(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("🚨 Error fetching contents:", err);
        setError("Failed to fetch contents data");
      } finally {
        setLoading(false);
      }
    };

    fetchContents();
  }, []);

  if (loading)
    return (
      <div className="test-loader">
        <span className="loader"></span>
        <p>Loading contents...</p>
      </div>
    );

  if (error)
    return (
      <div className="test-error">
        <p style={{ color: "red" }}>{error}</p>
      </div>
    );

  return (
    <div className="content-page-wrapper">
      <section className="content-header-wrapper">
        <h1>UPICON Contents</h1>
        <div className="content-underline fade-in"></div>
      </section>

      <section className="content-container">
        {contents.length === 0 ? (
          <p>No contents found.</p>
        ) : (
          contents.map((item) => {
            // ✅ Parse image field (can be array or string)
            let images = [];
            try {
              if (typeof item.image === "string") {
                const parsed = JSON.parse(item.image);
                images = Array.isArray(parsed) ? parsed : [item.image];
              } else if (Array.isArray(item.image)) {
                images = item.image;
              }
            } catch {
              images = [item.image]; // fallback
            }

            return (
              <div key={item.id} className="content-card fade-in-up">
                <div className="content-card-img-wrapper">
                  {images.length > 0 ? (
                    images.map((imgName, i) => (
                      <img
                        key={i}
                        src={`${IMAGE_PATH}contents/${imgName}`}
                        alt={item.title}
                        className="content-card-img"
                        onError={(e) => (e.target.style.display = "none")}
                      />
                    ))
                  ) : (
                    <img
                      src={`${IMAGE_PATH}contents/default.png`}
                      alt="Default"
                      className="content-card-img"
                    />
                  )}
                </div>
{console.log("🖼️ Image field:", item.image)};
                <div className="content-card-info">
                  <h3 className="content-title">{item.title || "Untitled"}</h3>
                </div>
              </div>
            );
          })
        )}
      </section>
    </div>
  );
}
