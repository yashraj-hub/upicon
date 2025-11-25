import React, { useState } from "react";
import HeroSection from "../../components/HeroSection/HeroSection";
import HeroSectionBackground from "../../assets/career/3.1b124d29035b4c904661.webp";
import "./Contact.css";
import {
  FaEnvelope,
  FaPhone,
  FaClock,
  FaLinkedin,
  FaInstagram,
  FaFacebook,
  FaTwitter,
} from "react-icons/fa";
import OurOffice from "./OurOffice";
import Footer from "../../components/Footer/Footer";
import SEO from "../../SEO/SEO";
import { addContact } from "../../api/apiService"; // ✅ Import added

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Simple validation
    if (!formData.name || !formData.email || !formData.message) {
      setFeedback("⚠️ Please fill all required fields.");
      return;
    }

    setLoading(true);
    setFeedback("");

    try {
      const res = await addContact(formData);
      console.log("📨 Contact form response:", res);

      if (res.code === 200 || res.status === "success") {
        setFeedback("✅ Your message has been sent successfully!");
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        setFeedback("❌ Failed to send. Please try again later.");
      }
    } catch (err) {
      console.error("Contact form error:", err);
      setFeedback("❌ Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // ✅ SEO Setup
  const pageTitle = "Contact | UP Industrial Consultants Limited (UPICON)";
  const description =
    "Get in touch with UP Industrial Consultants Limited (UPICON) for consultancy, training, and project support. Contact us via email or phone — we're here to empower industries and MSMEs across Uttar Pradesh.";
  const canonical = "https://www.upicon.in/contact";
  const ogImage = "https://www.upicon.in/assets/upicon-contact-og.jpg";

  return (
    <>
      <SEO
        title={pageTitle}
        description={description}
        canonical={canonical}
        image={ogImage}
        url={canonical}
      />

      <HeroSection
        titleLines={[{ text: "Contact" }]}
        overlayColor="linear-gradient(267deg, rgba(0, 0, 0, 0.7) 0%, rgba(62, 183, 187, 1) 100%)"
        backgroundImage={HeroSectionBackground}
        backgroundPosition="20% 10%"
      />

      <section className="contact-section">
        <div className="contact-container">
          {/* Left */}
          <div className="contact-left">
            <div className="contact-left-overlay">
              <h4 className="contact-left-subtitle">Contact Us</h4>
              <div className="contact-left-underline"></div>
              <h2 className="contact-left-heading">
                Unlock Your Potential: Join Our Team of Visionaries
              </h2>
              <p className="contact-left-para">
                Explore Exciting Career Opportunities and Make a Meaningful
                Impact
              </p>
              <div className="contact-left-links">
                <p>
                  <FaEnvelope className="icon" /> mdoffice@upicon.in
                </p>
                <p>
                  <FaEnvelope className="icon" /> info@upicon.in
                </p>
                <p>
                  <FaPhone className="icon" /> 0522 – 423-3727
                </p>
                <p>
                  <FaClock className="icon" /> Mon – Sat: 09.30 AM – 06.00 PM |
                  2nd & 4th Sat: Closed
                </p>
              </div>
              <div className="contact-social-icons">
                <FaLinkedin title="UPICON LinkedIn" />
                <FaInstagram title="UPICON Instagram" />
                <FaFacebook title="UPICON Facebook" />
                <FaTwitter title="UPICON Twitter" />
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="contact-right">
            <h2 className="contact-right-heading">Send us a message</h2>
            <p className="contact-right-subheading">
              Unlock Your Potential: Join Our Team of Visionaries
            </p>

            <form className="contact-form" onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Name"
                className="contact-input"
                name="name"
                value={formData.name}
                onChange={handleChange}
              />
              <input
                type="email"
                placeholder="E-mail"
                className="contact-input"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
              <input
                type="tel"
                placeholder="Phone Number"
                className="contact-input"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />
              <textarea
                placeholder="Message"
                className="contact-input contact-textarea"
                name="message"
                value={formData.message}
                onChange={handleChange}
              ></textarea>

              <button type="submit" className="contact-submit" disabled={loading}>
                {loading ? "Sending..." : "Send"}
                <i
                  style={{ marginLeft: "10px" }}
                  className="fa fa-paper-plane"
                  aria-hidden="true"
                ></i>
              </button>

              {feedback && <p className="contact-feedback">{feedback}</p>}
            </form>
          </div>
        </div>
      </section>

      <OurOffice />
      <Footer />
    </>
  );
}
