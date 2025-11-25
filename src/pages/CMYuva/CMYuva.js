import React from 'react'
import HeroSection from "../../components/HeroSection/HeroSection";
import HeroSectionBackground from "../../assets/CmYuva/yuva.png";
import CmYuvaOverview from "./CmYuvaOverview"
import CmYuvaUdyami from './CmYuvaUdyami';
import CmYuvaAccordion from './CmYuvaAccordion'
import Footer from '../../components/Footer/Footer'
import { Helmet, HelmetProvider } from "react-helmet-async";

export default function CMYuva() {
  return (
    <HelmetProvider>
      <Helmet>
        <title>CM YUVA Udyami Vikas Abhiyan | UPICON Entrepreneurship Program</title>
        <meta name="description" content="CM YUVA Udyami Vikas Abhiyan by UPICON empowers youth of Uttar Pradesh with entrepreneurship training, interest-free loans, and franchise opportunities to start their own business ventures." />
        <meta name="keywords" content="CM YUVA, UPICON, Youth Entrepreneurship, Franchise Opportunities, Uttar Pradesh, Skill Development, Business Loans, Entrepreneurship Training" />
        <meta name="author" content="U.P. Industrial Consultants Ltd." />
      </Helmet>

      <>
        <HeroSection
          titleLines={[{ text: "Mukhyamantri YUVA Udyami Vikas Abhiyan"}]}
          backgroundImage={HeroSectionBackground}
          overlayColor="linear-gradient(267deg, rgba(0, 0, 0, 0.7) 0%, rgba(62, 183, 187, 1) 100%)"
          backgroundPosition="20% 30%"
        />
        <CmYuvaOverview/>
        <CmYuvaUdyami/>
        <CmYuvaAccordion/>
        <Footer/>
      </>
    </HelmetProvider>
  )
}
