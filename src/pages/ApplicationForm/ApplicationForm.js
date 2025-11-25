import React, { useEffect, useState, useRef } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import HeroSection from "../../components/HeroSection/HeroSection";
import HeroSectionBackground from "../../assets/career/3.1b124d29035b4c904661.webp";
import Footer from "../../components/Footer/Footer";
import { IMAGE_PATH, applyJob } from "../../api/apiService";
import { AiOutlineFilePdf } from "react-icons/ai";

import "./ApplicationForm.css";

export default function ApplicationForm() {
  const location = useLocation();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    experience: "",
    message: "",
    resumeFile: null,
  });

  const [notification, setNotification] = useState({
    message: "",
    type: "",
    show: false,
  });

  const showNotification = (message, type = "info", duration = 2500) => {
    setNotification({ message, type, show: true });
    setTimeout(
      () => setNotification({ message: "", type: "", show: false }),
      duration
    );
  };

  const resetForm = () => {
    setForm({
      name: "",
      email: "",
      phone: "",
      experience: "",
      message: "",
      resumeFile: null,
    });

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  useEffect(() => {
    if (location.state && location.state.job) {
      setJob(location.state.job);
    } else {
      navigate("/careers");
    }
  }, [location, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "phone") {
      const digitsOnly = value.replace(/\D/g, "");
      setForm((prev) => ({ ...prev, phone: digitsOnly }));
      return;
    }

    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleResume = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.type !== "application/pdf") {
      showNotification("Please upload PDF only.", "error");
      fileInputRef.current.value = "";
      return;
    }

    setForm((prev) => ({ ...prev, resumeFile: file }));
  };

  const hasAlreadyApplied = (jobId, phone) => {
    const key = `applied_${jobId}_${phone}`;
    return !!localStorage.getItem(key);
  };

  const markAsApplied = (jobId, phone) => {
    const key = `applied_${jobId}_${phone}`;
    localStorage.setItem(key, Date.now().toString());
  };

  const validateForm = () => {
    const { name, email, phone, experience, message, resumeFile } = form;

    if (!name.trim())
      return showNotification("Full name is required.", "error") && false;
    if (!email.trim())
      return showNotification("Email is required.", "error") && false;
    if (!phone.trim())
      return showNotification("Phone number is required.", "error") && false;
    if (!experience.trim())
      return showNotification("Experience is required.", "error") && false;
    if (!message.trim())
      return showNotification("Message is required.", "error") && false;
    if (!resumeFile)
      return showNotification("Resume PDF is required.", "error") && false;

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return showNotification("Enter a valid email.", "error") && false;
    }

    if (!/^\d{10}$/.test(phone)) {
      return showNotification("Phone must be 10 digits.", "error") && false;
    }

    const wordCount = message.trim().split(/\s+/).length;
    if (wordCount < 10) {
      return (
        showNotification("Message must be more than 10 words.", "error") &&
        false
      );
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!job) return showNotification("No job selected.", "error");

    const phone = form.phone;

    if (hasAlreadyApplied(job.id, phone)) {
      resetForm();
      return showNotification("You already applied for this job.", "warning");
    }

    if (!validateForm()) return;

    setLoading(true);

    try {
      const response = await applyJob({
        opening_id: job.id,
        name: form.name,
        mobile: phone,
        email: form.email,
        experience: form.experience,
        about: form.message,
        resumeFile: form.resumeFile,
      });

      if (response.code === 200) {
        markAsApplied(job.id, phone);
        resetForm();
        showNotification("Application submitted successfully!", "success");
      } else if (response.message?.toLowerCase().includes("already")) {
        markAsApplied(job.id, phone);
        resetForm();
        showNotification("You already applied earlier.", "warning");
      } else {
        resetForm();
        showNotification(response.message || "Failed to submit.", "error");
      }
    } catch (err) {
      resetForm();
      showNotification("Server error, try again later.", "error");
    }

    setLoading(false);
  };

  if (!job) return null;

  return (
    <>
      <HeroSection
        titleLines={[{ text: job.title }]}
        backgroundImage={HeroSectionBackground}
        overlayColor="linear-gradient(267deg, rgba(0,0,0,0.7) 0%, rgba(62,183,187,1) 100%)"
      />

      <div className="appform-wrapper">
        <div className="appform-grid">
          {/* JOB CARD */}
          <aside className="job-details-card">
            <div className="job-card-top">
              <img
                src={
                  job.image
                    ? `${IMAGE_PATH}openings/${job.image}`
                    : "https://via.placeholder.com/300x160?text=Job"
                }
                alt={job.title}
              />
            </div>

            <div className="job-card-body">
              <h3>{job.title}</h3>
              <p>
                <strong>Location:</strong> {job.location}
              </p>
              <p>
                <strong>Experience:</strong> {job.experience}
              </p>
              <p>
                <strong>Positions:</strong> {job.positions}
              </p>
              <p>
                <strong>Description</strong>
              </p>
              <p
                className="desc-limit"
                dangerouslySetInnerHTML={{ __html: job.description }}
              />
            </div>

            <div className="job-actions">
              <Link to="/careers" className="back-btn">
                ← Back
              </Link>
            </div>
          </aside>

          {/* APPLICATION FORM */}
          <main className="application-form-card">
            <h2 className="form-heading">
              Apply for —{" "}
              <span style={{ color: "#309483ff" }}>{job.title}</span>
            </h2>

            <form className="apply-form" onSubmit={handleSubmit}>
              <div className="row">
                <label>
                  <b>Full Name</b>
                  <input
                    name="name"
                    value={form.name}
                    placeholder="Enter your full name"
                    onChange={handleChange}
                  />
                </label>

                <label>
                  <b>Email</b>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    placeholder="Enter your email address"
                    onChange={handleChange}
                  />
                </label>
              </div>

              <div className="row">
                <label>
                  <b>Phone</b>
                  <input
                    name="phone"
                    value={form.phone}
                    maxLength={10}
                    placeholder="Enter 10-digit mobile number"
                    onChange={handleChange}
                  />
                </label>

                <label>
                  <b>Experience (years)</b>
                  <input
                    name="experience"
                    value={form.experience}
                    placeholder="Enter your experience"
                    onChange={handleChange}
                  />
                </label>
              </div>

              <label className="full">
                <textarea
                  name="message"
                  value={form.message}
                  rows={5}
                  placeholder="Enter your message (minimum 10 words)"
                  onChange={handleChange}
                />
              </label>

              <label className="full file-input">

  <label
    htmlFor="resumeUpload"
    className={`custom-upload-btn ${form.resumeFile ? "file-selected" : ""}`}
  >
    <AiOutlineFilePdf className="file-icon" />
    {form.resumeFile
      ? `Selected: ${form.resumeFile.name}`
      : "Upload Resume (PDF only)"}
  </label>

  <input
    id="resumeUpload"
    type="file"
    ref={fileInputRef}
    accept=".pdf,application/pdf"
    onChange={handleResume}
  />

</label>


              <div className="form-actions">
                <button type="submit" className="submit-btn" disabled={loading}>
                  {loading ? "Submitting..." : "Submit Application"}
                </button>
              </div>
            </form>
          </main>
        </div>

        {notification.show && (
          <div className={`notification ${notification.type}`}>
            {notification.message}
          </div>
        )}
      </div>

      <Footer />
    </>
  );
}
