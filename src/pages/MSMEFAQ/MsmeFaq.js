import React, { useState, useEffect } from "react";
import "./MsmeFaq.css";

import HeroSection from "../../components/HeroSection/HeroSection";
import HeroSectionBackground from "../../assets/faq.png";
import Footer from "../../components/Footer/Footer";
import SEO from "../../SEO/SEO"; // ✅ Import SEO component

export default function MsmeFaq() {
  const [activeIndex, setActiveIndex] = useState(null);
  const [visible, setVisible] = useState(false);

  // ✅ SEO Data
  const seoData = {
    title: "MSME FAQs | Frequently Asked Questions on MSME Project Reports | UPICON",
    description:
      "Find answers to all your MSME-related queries. Learn why project reports are essential, what to include, and how they help in securing loans, subsidies, and funding for startups.",
    keywords:
      "MSME FAQs, MSME project report, MSME funding, MSME loans, project report format, MSME government schemes, small business funding, MSME subsidy, UPICON MSME support",
    author: "UP Industrial Consultants Limited",
    ogTitle: "MSME FAQs | Project Report Guidance by UPICON",
    ogDescription:
      "Explore detailed FAQs about MSME project reports and how they help in getting funding, government support, and business growth.",
    ogImage:
      "https://www.upicon.in/static/media/faq.png", // you can use actual hosted image URL
    ogUrl: "https://www.upicon.in/msme-faq",
    canonical: "https://www.upicon.in/msme-faq",
  };

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const faqItems = [
    {
      question: "Why is creating an MSME project report important?",
      answer:
        "Creating an MSME project report is essential in securing loans, grants, or other financial support from banks, government schemes, or investors. It provides a detailed business overview, which helps stakeholders assess details, evaluate its viability, and make an informed decision.",
    },
    {
      question: "What is the ideal length for an MSME project report?",
      answer:
        "While there is no defined ideal length for an MSME project report, it should be thorough enough to address all necessary aspects of the business, including market analysis, financial projections, and funding requirements. Typically, it is made in 20 to 40 pages, depending on the project.",
    },
    {
      question: "Is it possible for me to create an MSME project report on my own?",
      answer:
        "Absolutely! Yes, you can definitely prepare an MSME project report on your own. However, it is advisable to seek input from financial experts or business advisors to ensure that all the information is accurate and complete, especially regarding financial projections.",
    },
    {
      question: "Is it mandatory to submit a project report to apply for MSME loans?",
      answer:
        "Yes, banks and financial institutions often expect a project report when you want to apply for MSME loans, especially when the amount is large or when applying under government schemes.",
    },
    {
      question: "What are the essential elements of a project report for MSMEs?",
      answer:
        "The MSME project report typically includes an executive summary, business description, market research, product or service description, organizational structure, implementation plan, financial projections, and funding requirements.",
    },
    {
      question: "How to calculate financial projections in an MSME project report?",
      answer:
        "Financial projections are developed by analyzing various factors, including market research, historical performance data, industry benchmarks, and informed assumptions regarding future revenues and expenses. This comprehensive approach allows businesses to estimate their financial outcomes with greater accuracy.",
    },
    {
      question: "What does break-even analysis refer to in a project report for MSMEs?",
      answer:
        "A break-even analysis is a financial assessment used in MSME project reports to identify the point in a business where total revenues equal total costs, resulting in neither profit nor loss. This is the point at which a business begins to generate profit. The analysis helps businesses determine the minimum sales required to cover both fixed and variable costs.",
    },
    {
      question: "How does an MSME project report contribute to obtaining government subsidies?",
      answer:
        "An MSME report is essential for getting government subsidies, as it provides a detailed overview of the business plan, financial projections, and operational strategies. Government schemes often require this report to evaluate the business's eligibility for financial assistance or subsidized support, ensuring that the proposed project aligns with regulatory standards and funding criteria.",
    },
    {
      question: "Can startups utilize MSME project reports to secure funding?",
      answer:
        "Yes, startups can use MSME project reports for funding. These reports describe the business plan, financial projections, and market analysis, helping to present the startup's viability to investors and financial institutions. A well-prepared project report can enhance credibility and improve the chances of securing funding.",
    },
    {
      question: "How frequently should an MSME project report be revised?",
      answer:
        "It is particularly important to revise the report whenever you are seeking new loans or financing options. Additionally, the report should be updated whenever there are significant changes in the business model, operational strategies, or financial projections.",
    },
  ];

  // Fade-in animation when scrolled into view
  useEffect(() => {
    const onScroll = () => {
      const section = document.querySelector(".msme-faq-container");
      if (section) {
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) setVisible(true);
      }
    };
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* ✅ SEO Injected */}
      <SEO {...seoData} />

      <HeroSection
        titleLines={[{ text: "FAQs about MSME Project Reports" }]}
        backgroundImage={HeroSectionBackground}
        overlayColor="linear-gradient(267deg, rgba(0, 0, 0, 0.7) 0%, rgba(62, 183, 187, 1) 100%)"
        backgroundPosition="20% 90%"
      />

      <section className={`msme-faq-container ${visible ? "visible" : ""}`}>
        <h2 className="msme-faq-heading">
          Got Questions? We've Got Answers!
          <div className="msme-faq-underline"></div>
        </h2>

        <div className="msme-faq-accordion">
          {faqItems.map((faq, index) => (
            <div
              key={index}
              className={`msme-faq-item ${
                activeIndex === index ? "active" : ""
              }`}
            >
              <button
                className="msme-faq-question"
                onClick={() => toggleAccordion(index)}
              >
                {faq.question}
                <span   className="msme-faq-icon">
                  {activeIndex === index ? "−" : "..."}
                </span>
              </button>

              <div
                className={`msme-faq-answer-wrapper ${
                  activeIndex === index ? "open" : ""
                }`}
              >
                <p className="msme-faq-answer">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </>
  );
}
