

import React from "react";
import "./Spotlight.css";
import bgImage from "./reserch.png";
import nikkiImage from "./37e4c7b4b6b8f68a40b139a9f871e1fa14f345c5.png";

export default function Spotlight() {
  return (
    <section className="spotlight-section">
      <div
        className="spotlight-bg"
        style={{ backgroundImage: `url(${bgImage})` }}
      ></div>

      <div className="spotlight-content">
        <h2 className="spotlight-title">Product Showcase</h2>

        <div className="spotlight-inner">
          {/* ===== Left Column ===== */}
          <div className="spotlight-text">
            <p className="spotlight-subtitle">ODOP Products</p>

            <h3 className="spotlight-subheading">
              Let's explore 1st Product of the Artisans under ODOP from the state of Uttar Pradesh
            </h3>

            <p className="spotlight-hindi">
              <span className="highlight-color">ज़िला बांदा</span> को प्रदेश भर में एक नई पहचान
              दिलाने का अगर सपना हो, तो उसमें संघर्ष भी होगा, इस संघर्ष से निकली
              सफलता भी होगी, और इस सफलता में औरों के लिए एक बड़ी मिसाल भी होगी।
            </p>

            <p className="spotlight-hindi">
              <span className="highlight-bold">
                बांदा की निक्की, सिलाई मशीन और सुई-धागे से ऐसे ही एक सपने को हकीकत में बदल रही है
              </span>{" "}
              तमाम मुश्किलों से पार पाते हुए निक्की ने सिलाई व बुनाई को अपने स्वरोजगार का साथी बनाया। 
              जोश और उत्साह की कभी कमी न थी तो समय के साथ यही स्वरोजगार एक छोटे व्यवसाय में बदल गया। 
              निक्की अपनी इस कामयाबी की शुरुआत के बारे में बताती हैं, ‘मुझे बचपन से ही सिलाई और बुनाई के काम में बेहद दिलचस्पी थी। इस शौक़ ने ही मुझे इस काम में आगे बढ़ने के लिए प्रोत्साहित किया।'
            </p>

            <p className="spotlight-hindi ">
              <span className="highlight-color">
                निक्की की उद्यमी बनने की इस चाहत में उनके परिवार ने उनका पूरा सहयोग किया
              </span>, और इस तरह उनकी खुद के पैरों पर खड़ा होने, आत्मनिर्भर बनने और परिवार को आर्थिक मदद देने की नींव पड़ी। 
              सिलाई व बुनाई के लिए लगन और समर्पण ने निक्की को बेहतर गुणवत्ता वाले प्रोडक्ट बनाने में बेहद मदद की। 
              आज, निक्की की पहचान अपने कस्बे में ही नहीं बल्कि बांदा ज़िले के कई हिस्सों में एक प्रमुख उत्पादक के तौर पर बन चुकी है। 
              बतौर निक्की, ‘मेरे बनाए हुए प्रोडक्ट्स लोगों के बीच काफी प्रसिद्ध हो रहे हैं। इससे मुझे और भी बेहतर सामान तैयार करने की प्रेरणा मिली है।'
            </p>
          </div>

          {/* ===== Right Column ===== */}
          <div className="spotlight-card">
            <img src={nikkiImage} alt="Nikki" />
            <div className="card-content">
              <h4>Arpit Kumar</h4>
              <p className="location">Location : Barabanki</p>
            </div>
            <div className="card-footer">
              <span className="tag">Stitching and Sewing</span>
            </div>
          </div>
        </div>

        {/* ===== Bottom Paragraph ===== */}
        <p className="spotlight-hindi spotlight-bottom">
          अपने सपने को पूरा करने में जी-जान से जुटी निक्की ने अब एक और सपना बुन लिया है।
          अपने छोटे से कारोबार को धीरे-धीरे बड़ा करने का, जिससे अपने जैसे मेहनती व सिलाई-बुनाई में कुशल महिलाओं को जोड़ सकें और उन्हें रोजगार मुहैया करा सकें।
          निक्की अपने स्वरोजगार से कारोबार तक के इस सफर में अपने सबसे बड़े सहयोगी रहे यूपीकाॅन व उत्तर प्रदेश सरकार को शुक्रिया अदा करना नहीं भूलती।
          निक्की कहती हैं, ‘मेरे व्यवसाय को आगे बढ़ाने में उत्तर प्रदेश सरकार व{" "}
          <span className="highlight-bold">यूपीकाॅन ने मेरा बड़ा साथ दिया है, और मेरा हर कदम पर मार्गदर्शन किया है</span>।'
        </p>
      </div>
    </section>
  );
}
