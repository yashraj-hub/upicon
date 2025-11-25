import React from "react";
import "./MoreStories.css";
import img2 from "./3d8c77a2ebc302ee06f394697c385103c02fc6de.png";
import img3 from  "./96da748fdf9eeaccbf803e56303d40420663c54a.png";
import img1 from "./d08f5d9b373f9293603a010be148aa3f66739eaa.png";
import img4 from  "./f1fddc56d8efb825f40a11b1707243c72d4a5246.png";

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
