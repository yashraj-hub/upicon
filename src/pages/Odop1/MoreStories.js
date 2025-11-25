import React from "react";
import "./MoreStories.css";
import img2 from "./ead43438b9da56a5aa5084712cba08d7fd462568.png";
import img3 from  "./9ab7d6bb4fc13207f7b259f0a69e2d638c3053bd.png";
import img1 from "./7b5efcd863276fd74d543ce3858a456818a4e9a1.png";
import img4 from  "./f0897e79ee0e63c303e8fcc07d05f3d5679eb72b.png";

const stories = [
  {
    id: 1,
    image: img1,
    title: "जिला बांदा",
    description:
      "को प्रदेश भर में एक नई पहचान दिलाने का अगर सपना हो, तो उसमें संघर्ष भी होगा, इस संघर्ष में मिलनी सफलता भी होगी, और इस सफलता में औरों के लिए एक बड़ी मिसाल भी होगी",
  },
  {
    id: 2,
    image: img2,
    title: "जिला बांदा",
    description:
      "को प्रदेश भर में एक नई पहचान दिलाने का अगर सपना हो, तो उसमें संघर्ष भी होगा, इस संघर्ष में मिलनी सफलता भी होगी, और इस सफलता में औरों के लिए एक बड़ी मिसाल भी होगी",
  },
  {
    id: 3,
    image: img3,
    title: "जिला बांदा",
    description:
      "को प्रदेश भर में एक नई पहचान दिलाने का अगर सपना हो, तो उसमें संघर्ष भी होगा, इस संघर्ष में मिलनी सफलता भी होगी, और इस सफलता में औरों के लिए एक बड़ी मिसाल भी होगी",
  },
  {
    id: 4,
    image: img4,
    title: "जिला बांदा",
    description:
      "को प्रदेश भर में एक नई पहचान दिलाने का अगर सपना हो, तो उसमें संघर्ष भी होगा, इस संघर्ष में मिलनी सफलता भी होगी, और इस सफलता में औरों के लिए एक बड़ी मिसाल भी होगी",
  },
];

export default function MoreStories() {
  return (
    <section className="more-stories-section">
      <h2 className="more-stories-title">MORE STORIES</h2>
      <div className="more-stories-grid">
        {stories.map((story) => (
          <div className="story-card" key={story.id}>
            <img src={story.image} alt={story.title} className="story-img" />
            <p className="story-text">
              <span className="highlight">{story.title}</span> {story.description}
            </p>
            <a href="#" className="read-more">
              Read More <span>→</span>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
