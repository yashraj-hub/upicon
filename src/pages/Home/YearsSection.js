import React from "react";
import "./YearsSection.css";
import yrsvideo from "../../assets/1682918705027049.compressed.mp4";
import lrgimg from "../../assets/Rectangle.png";
import sdimg1 from "../../assets/RectangleL.png";
import sdimg2 from "../../assets/Honoured.png";
const YearsSection = () => {
  return (
    <>
      {" "}
      <div className="years-wrapper">
        {" "}
        <div className="years-width-setter">
          {" "}
          <div className="years-section1">
            {" "}
            <div className="years-left-text">
              {" "}
              <h3 className="years-heading">
                {" "}
                <span>50 Years of UPICON</span>{" "}
              </h3>{" "}
              <h2 className="years-sub-heading">
                {" "}
                5 Decades of Transforming Uttar Pradesh’s Entrepreneurship
                Landscape{" "}
              </h2>{" "}
              <p className="years-para">
                {" "}
                At UPICON, we distinguish ourselves as the ideal choice for
                industrial consultancy due to our vision and unwavering
                commitment to excellence. Our deep understanding of the industry
                and idea of leveraging District Resources has empowered the
                growth and development of MSMEs in the local business landscape.
                Through alliances with organizations such as SIDBI, IDBI, NSDC,
                NSIC, Ministry of Panchayati Raj, IFCI, ICICI, SBI, PNB, and
                taking up World Bank-funded projects, RAMP, we have strengthened
                MSMEs, making them pillars of economic development, innovation,
                job creation, and empowerment of Uttar Pradesh.{" "}
              </p>{" "}
              <button className="years-btn">Learn More</button>{" "}
            </div>{" "}
            <video className="years-video" controls>
              {" "}
              <source src={yrsvideo} type="video/mp4" /> Your browser does not
              support the video tag.{" "}
            </video>{" "}
          </div>{" "}
          <div className="years-section2">
            {" "}
            <img
              className="years-lrg-img"
              src={lrgimg}
              alt="Large showcase"
            />{" "}
            <blockquote>
              {" "}
              “At UPICON, we excel in providing comprehensive solutions.”{" "}
            </blockquote>{" "}
          </div>{" "}
          <div className="years-section3">
            {" "}
            <div className="years-sml-img1-container"> </div>{" "}
            <div className="years-sml-img2-container"> </div>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </>
  );
};
export default YearsSection;
