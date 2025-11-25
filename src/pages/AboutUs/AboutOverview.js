import React from "react";
import "./AboutOverview.css";
import about1 from "../../assets/about1.png";
import about2 from "../../assets/about2.png";

const AboutOverview = () => {
  return (
    <section className="about-section">
      <div className="about-container">
        <p className="about-overview fade-in" style={{ animationDelay: "0s" }}>
          Overview
        </p>

        <h2
          className="about-overview-subheading fade-in"
          style={{ animationDelay: "0.1s" }}
        >
          Detailed Information About Coverage Offered By UP Industrial
          Consultants Limited
        </h2>

        <div className="about-row">
          <div className="about-text">
            <p
              className="about-paragraph fade-in"
              style={{ animationDelay: "0.2s" }}
            >
              In Uttar Pradesh, the heartland of India, Micro, Small, and Medium
              Enterprises (MSMEs) form the backbone of our economy, driving
              innovation, generating employment, and promoting inclusive
              entrepreneurial growth. At UPICON, we recognize the immense
              potential of this sector and are committed to taking the necessary
              steps to ensure its continued success.
            </p>

            <p
              className="about-paragraph fade-in"
              style={{ animationDelay: "0.4s" }}
            >
              UP Industrial Consultants Limited was established by the
              Government of Uttar Pradesh in 1974 and further restructured in
              1976 by the Industrial Development Bank of India (IDBI). As a
              visionary consultancy organization, UPICON is dedicated to being a
              provider of end-to-end support to micro, small, and medium
              enterprises (MSMEs) while building a dynamic entrepreneurial
              ecosystem. Our core mission has always been to encourage and
              nurture entrepreneurship by offering resources, mentorship, and
              financial assistance to local businesses to succeed and contribute
              to the economy growth.
            </p>

            <p
              className="about-paragraph fade-in"
              style={{ animationDelay: "0.6s" }}
            >
              Uttar Pradesh is experiencing a surge in entrepreneurial spirit,
              with MSMEs venturing into diverse sectors such as manufacturing,
              technology, agriculture, and services. This growth reflects the
              evolving and adaptive small business ecosystem and the drive of
              entrepreneurs to explore new opportunities. To further support
              this growth, UPICON plays a crucial role in facilitating access to
              skill development through various training programs for artisans
              and aspiring entrepreneurs, providing consultancy for new
              businesses, assistance in securing financial aid, advocating for
              technology upgrades, and expanding access to markets.
            </p>

            <p
              className="about-paragraph fade-in"
              style={{ animationDelay: "0.8s" }}
            >
              We firmly believe that government initiatives are crucial for the
              growth of Uttar Pradesh's economy. Programs like the Vishwakarma
              Shram Samman Yojana (VSSY), World-Bank Funded Project – RAMP,
              SANKALP, One District One Product (ODOP), Jal Jeevan Mission,
              schemes for SC/ST/OBC communities, Handicraft, Mission Shakti, and
              many more are instrumental in uplifting the underprivileged,
              providing skills and training to artisans and aspiring business
              owners, and empowering them to earn their livelihoods and build
              better lives. These initiatives not only strengthen individual
              livelihoods but also contribute significantly to the state's
              overall economic and entrepreneurship development.
            </p>
          </div>

          <div className="about-image-container">
            <img
              src={about1}
              loading="lazy"
              decoding="async"
              alt="UPICON Workshop 1"
              className="about-image fade-in"
              style={{ animationDelay: "1s" }}
            />
            <img
              src={about2}
              loading="lazy"
              decoding="async"
              alt="UPICON Workshop 2"
              className="about-image fade-in"
              style={{ animationDelay: "1.2s" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutOverview;
