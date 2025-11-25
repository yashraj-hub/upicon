import React, { useEffect, useState } from "react";
import "./Careers.css";
import HeroSection from "../../components/HeroSection/HeroSection";
import Footer from "../../components/Footer/Footer";
import { Link } from "react-router-dom";
import { getOpenings, IMAGE_PATH } from "../../api/apiService";
import SEO from "../../SEO/SEO"; // ✅ Added SEO component import

export default function Careers() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [backendMessage, setBackendMessage] = useState("");
  const [scrollFade, setScrollFade] = useState([]);

  // ✅ SEO Data for Careers Page
  const pageTitle = "Careers | UP Industrial Consultants Limited (UPICON)";
  const description =
    "Explore exciting career opportunities at UP Industrial Consultants Limited (UPICON). Join our team of professionals driving industrial growth and MSME empowerment across Uttar Pradesh.";
  const canonical = "https://www.upicon.in/careers";
  const ogImage = "https://www.upicon.in/assets/upicon-careers-og.jpg";
  const pageUrl = canonical;

  // 🔹 Fetch job openings
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await getOpenings();
        console.log("✅ CAREER OPENINGS DATA:", response);

        if (response?.message) setBackendMessage(response.message);

        if (response && Array.isArray(response.data)) {
          setJobs(response.data);
        } else if (Array.isArray(response)) {
          setJobs(response);
        } else {
          setJobs([]);
        }
      } catch (err) {
        console.error("Error fetching openings:", err);
        setError("Failed to fetch job openings.");
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  // 🔹 Scroll animation
  useEffect(() => {
    const handleScroll = () => {
      const elements = document.querySelectorAll(".career-card");
      elements.forEach((el, index) => {
        const top = el.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
          setScrollFade((prev) => {
            const updated = [...prev];
            updated[index] = true;
            return updated;
          });
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [jobs]);

  return (
    <>
      {/* ✅ SEO Meta Setup */}
      <SEO
        title={pageTitle}
        description={description}
        canonical={canonical}
        image={ogImage}
        url={pageUrl}
      />

      {/* ✅ Hero Section */}
      <HeroSection
        titleLines={[
          { text: "Unlock Your Potential: Join Our Team of Visionaries" },
        ]}
        backgroundImage="https://images.pexels.com/photos/3183183/pexels-photo-3183183.jpeg"
        backgroundPosition="20% 70%"
        overlayColor="linear-gradient(267deg, rgba(0,0,0,0.7) 0%, rgba(62,183,187,1) 100%)"
      />

      <div className="career-page-wrapper">
        <section className="career-header-wrapper">
          <h1>Recent Job Openings</h1>
          <div className="career-underline fade-in"></div>
        </section>

        {/* ✅ Loading / Error / Conditional Rendering */}
        {loading ? (
          <div className="career-loader">
            <span className="loader"></span>
            <p>Loading job openings...</p>
          </div>
        ) : error ? (
          <div className="career-error">
            <p>{error}</p>
          </div>
        ) : jobs.length === 0 ? (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              color: "#eb770c",
              fontWeight: 500,
              textAlign: "center",
              minHeight: "150px",
            }}
            className="career-message"
          >
            <p>{backendMessage || "No current openings available."}</p>
          </div>
        ) : (
          <section className="career-jobs-container">
            {jobs.map((job, index) => (
              <div
                key={job.id}
                className={`career-card ${
                  scrollFade[index] ? "fade-in-up" : ""
                }`}
              >
                {job.image && (
                  <div className="career-card-img-wrapper">
                    <img
                      src={`${IMAGE_PATH}openings/${job.image}`}
                      alt={job.title || "Job Opening at UPICON"}
                      className="career-card-img"
                      onError={(e) => (e.target.style.display = "none")}
                    />
                  </div>
                )}

                <div className="career-card-info">
                  <h3 className="career-title">{job.title}</h3>
                  <p className="career-detail">
                    <strong>Positions:</strong> {job.positions || "1"}
                  </p>
                  <p className="career-detail">
                    <strong>Experience:</strong>{" "}
                    {job.experience ? `${job.experience} Years` : "N/A"}
                  </p>
                  <p className="career-detail">
                    <strong>Location:</strong> {job.location || "Lucknow"}
                  </p>
                  <Link
                    to="/application-form"
                    state={{ job }}
                    className="apply-btn"
                  >
                    Apply Now
                  </Link>
                </div>
              </div>
            ))}
          </section>
        )}
      </div>

      <Footer />
    </>
  );
}
