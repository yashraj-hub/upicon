import React from "react";
import "./PrivacyPolicy.css";
import HeroSection from "../../components/HeroSection/HeroSection";
import Footer from "../../components/Footer/Footer";
import SEO from "../../SEO/SEO";

export default function PrivacyPolicy() {
  return (
    <>
      {/* ======================= SEO ======================= */}
      <SEO
        title="Privacy Policy | UP Industrial Consultants Limited (UPICON)"
        description="Read the official Privacy Policy of UP Industrial Consultants Limited (UPICON). Learn how we collect, use, retain, and protect your personal information when you interact with our website and services."
        keywords="UPICON Privacy Policy, UP Industrial Consultants Limited, data protection, personal information, website privacy, data collection policy, cookies usage, UPICON legal policies"
        canonical="https://www.upicon.in/privacy-policy"
        url="https://www.upicon.in/privacy-policy"
        image="https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg"
        type="article"
        schema={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline:
            "Privacy Policy - UP Industrial Consultants Limited (UPICON)",
          description:
            "Official Privacy Policy detailing how UPICON collects, uses, safeguards, and manages personal information.",
          url: "https://www.upicon.in/privacy-policy",
          publisher: {
            "@type": "Organization",
            name: "UP Industrial Consultants Limited (UPICON)",
            logo: {
              "@type": "ImageObject",
              url: "https://www.upicon.in/logo.png",
            },
          },
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": "https://www.upicon.in/privacy-policy",
          },
        }}
      />

      {/* ======================= PAGE CONTENT ======================= */}
      <HeroSection
        titleLines={[{ text: "Privacy Policy" }]}
        backgroundImage="https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg"
        overlayColor="linear-gradient(267deg, rgba(0, 0, 0, 0.7) 0%, rgba(62, 183, 187, 1) 100%)"
        backgroundPosition="20% 30%"
      />

      <div className="pp-wrapper">
        <div className="pp-content">
          <h1 className="pp-heading">Privacy Policy</h1>

          <p
            style={{ fontWeight: "600", color: "#373737ff" }}
            className="pp-updated"
          >
            Last updated:{" "}
            <span style={{ color: "#e68021" }}>November 17, 2025</span>
          </p>

          <p>
            UP Industrial Consultants Limited ("UPICON", "we", "our" or "us")
            respects your privacy and is committed to safeguarding the personal
            information you share with us. This Privacy Policy explains how we
            collect, use, store and protect your information when you visit our
            website, interact with our services, or communicate with us through
            any channel. By accessing our website, you agree to the practices
            described in this Policy.
          </p>

          <h2>1. Information We Collect</h2>

          <h3>1.1 Personal Information</h3>
          <p>
            We may collect personal details voluntarily provided by you,
            including:
          </p>
          <ul>
            <li>Name</li>
            <li>Email address</li>
            <li>Phone number</li>
            <li>Company or organisational details</li>
            <li>Information submitted via contact forms or enquiries</li>
          </ul>

          <h3>1.2 Technical and Usage Data</h3>
          <p>
            When you access our website, we may automatically collect
            non-personal technical data, such as:
          </p>
          <ul>
            <li>Your IP address</li>
            <li>Browser type and version</li>
            <li>Device information</li>
            <li>Pages visited and time spent on the website</li>
            <li>Operating system and general location</li>
          </ul>

          <h3>1.3 Cookies and Tracking Tools</h3>
          <p>
            Cookies are used to improve website functionality, enhance user
            experience, analyse website traffic and personalise your
            interaction. You may disable cookies through your browser settings;
            however, some parts of the website may not function properly.
          </p>

          <h2>2. How We Use Your Information</h2>
          <p>We may use your information for the following purposes:</p>
          <ul>
            <li>To respond to enquiries and provide customer assistance</li>
            <li>To deliver requested services, proposals or information</li>
            <li>To improve website performance and navigation</li>
            <li>To communicate important notices or operational updates</li>
            <li>To conduct research, analytics and service improvement</li>
            <li>To personalise your experience and recommended content</li>
            <li>
              To send newsletters or promotional messages with your consent
            </li>
          </ul>

          <h2>3. Sharing and Disclosure of Information</h2>

          <h3>3.1 Third-Party Service Providers</h3>
          <p>
            We may share information with verified third-party vendors who help
            us operate the website or deliver services, such as:
          </p>
          <ul>
            <li>Hosting and cloud service providers</li>
            <li>Analytics and performance tracking tools</li>
            <li>Email communication systems</li>
            <li>Security and data protection providers</li>
          </ul>

          <h3>3.2 Legal and Compliance Obligations</h3>
          <p>
            We may disclose your information if required by law, legal process,
            court order, or a government authority.
          </p>

          <h3>3.3 Business Restructuring</h3>
          <p>
            In a merger, acquisition, restructuring or transfer of assets,
            personal information may be included as part of the transaction. If
            required, we will inform affected users regarding such changes.
          </p>

          <h2>4. Data Retention</h2>
          <p>
            We retain personal information only as long as necessary for the
            purposes described in this Policy or to meet legal and operational
            requirements. After this period, information is securely deleted or
            anonymised.
          </p>

          <h2>5. Data Security</h2>
          <p>
            We use administrative, technical and physical safeguards to protect
            your data against unauthorised access, alteration or misuse.
            However, no method of transmission over the internet is fully
            secure.
          </p>

          <h2>6. Your Rights and Choices</h2>
          <p>You may have the right to:</p>
          <ul>
            <li>Request access to your personal data</li>
            <li>Request corrections or updates</li>
            <li>Request deletion of your information</li>
            <li>Opt out of marketing communications</li>
            <li>Restrict or object to certain data processing activities</li>
          </ul>

          <h2>7. Third-Party Links</h2>
          <p>
            Our website may contain links to external websites. We are not
            responsible for the content or privacy practices of such third-party
            sites. We encourage reviewing their privacy policies.
          </p>

          <h2>8. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy periodically. The revised version
            will be posted with an updated date. Continued use of our website
            means you accept these changes.
          </p>

          <h2>9. Contact Us</h2>
          <p>For questions or privacy-related requests, contact:</p>

          <p>
            <strong>UP Industrial Consultants Limited</strong>
          </p>
          <p>
            7th Floor, Summit Building, Vibhuti Khand,
            <br />
            Gomti Nagar, Lucknow - 226010
          </p>
          <p>
            Email:{" "}
            <a style={{ color: "#ff7b00" }} href="mailto:info@upicon.in">
              info@upicon.in
            </a>
          </p>
        </div>
      </div>

      <Footer />
    </>
  );
}
