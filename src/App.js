// App.js
import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { IoIosArrowUp } from "react-icons/io";

// Components
import Navbar from "./components/Navbar/Navbar";
import SocialLinks from "./components/SocialLinks/SocialLinks";
import ChatBot from "./ChatBot";

// Pages
import Home from "./pages/Home/Home";
import AboutUs from "./pages/AboutUs/AboutUs";
import BusinessUnits from "./pages/BusinessUnits/BusinessUnits";
import Careers from "./pages/Careers/Careers";
import CMYuva from "./pages/CMYuva/CMYuva";
import ComingSoon from "./pages/ComingSoon/ComingSoon";
import Articles from "./pages/Articles/Articles";
import UPICONWebinars from "./pages/UPICONWebinars/UPICONWebinars";
import IndustryNewsUpdates from "./pages/IndustryNews/IndustryNewsUpdates";
import MsmeFaq from "./pages/MSMEFAQ/MsmeFaq";
import ApplicationForm from "./pages/ApplicationForm/ApplicationForm";
import Karigar from "./pages/Karigar/Karigar";
import Odop from "./pages/Odop/Odop";
import Contact from "./pages/Contact/Contact";
import Consultancy from "./pages/Consultancy/Consultancy";
import Retail from "./pages/Retail/Retail";
import SkillDevelopment from "./pages/SkillDevelopment/SkillDevelopment";
import CRS from "./pages/CRS/CRS";
import BankingFinancial from "./pages/BankingFinancial/BankingFinancial";
import TechnologyInnovation from "./pages/TechnologyInnovation/TechnologyInnovation";
import Empowerment from "./pages/Empowerment/Empowerment";
import Test from "./pages/TEST/Test";
import Initiatives from "./pages/Initiatives/Initiatives";
import Display from "./pages/Articles/Display";
import DisplayInitiatives from "./pages/Initiatives/DisplayInitiatives";
import PrivacyPolicy from "./pages/PP/PrivacyPolicy";
// Scroll-to-top handler
function ScrollHandler() {
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  useEffect(() => {
    const toggleVisibility = () => setVisible(window.scrollY > 50);
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <button
      onClick={scrollToTop}
      style={{
        position: "fixed",
        bottom: "20px",
        right: "20px",
        padding: "10px 11px",
        borderRadius: "50%",
        border: "none",
        background: "black",
        color: "#fff",
        cursor: "pointer",
        fontSize: "16px",
        display: visible ? "block" : "none",
        zIndex: 9999,
        opacity: "20%",
        transition: "all 0.3s",
      }}
    >
      <IoIosArrowUp />
    </button>
  );
}

function App() {
  return (
    <Router>
      {/* <ChatBot /> */}
      <Navbar />
      <SocialLinks />
      <ScrollHandler />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/business-units" element={<BusinessUnits />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/cmyuva" element={<CMYuva />} />
        <Route path="/coming-soon" element={<ComingSoon />} />
        <Route path="/articles" element={<Articles />} />
        <Route path="/webinars" element={<UPICONWebinars />} />
        <Route path="/industry-news" element={<IndustryNewsUpdates />} />
        <Route path="/msme" element={<MsmeFaq />} />
        <Route path="/application-form" element={<ApplicationForm />} />
        <Route path="/karigar" element={<Karigar />} />
        <Route path="/odop" element={<Odop />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/consultancy" element={<Consultancy />} />
        <Route path="/retail" element={<Retail />} />
        <Route path="/skill-development" element={<SkillDevelopment />} />
        <Route path="/csr-training" element={<CRS />} />
        <Route path="/financial-Inclusion" element={<BankingFinancial />} />
        <Route path="/technology" element={<TechnologyInnovation />} />
        <Route path="/empowerment" element={<Empowerment />} />
        <Route path="/test" element={<Test />} />
        <Route path="/initiatives" element={<Initiatives />} />
        <Route path="/:slug" element={<Display />} />
        {/* <Route path="/initiatives/:slug" element={<DisplayInitiatives />} /> */}
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      </Routes>

    </Router>
  );
}

export default App;

// privacy-policy
