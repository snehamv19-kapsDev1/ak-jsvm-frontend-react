import React from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import './Facilities.css'; // Import the CSS file for styling

const Facilities = () => {
  const departmentsArray = [
    {
      name: "Aarogya Kendra",
      imageUrl: "/aarogya-kendra-clipart.jpeg",
    },
    {
      name: "Niwara",
      imageUrl: "/departments/ortho.jpg",
    },
  ];

  const responsive = {
    extraLarge: {
      breakpoint: { max: 3000, min: 1324 },
      items: 4,
      slidesToSlide: 1, // optional, default to 1.
    },
    large: {
      breakpoint: { max: 1324, min: 1005 },
      items: 3,
      slidesToSlide: 1, // optional, default to 1.
    },
    medium: {
      breakpoint: { max: 1005, min: 700 },
      items: 2,
      slidesToSlide: 1, // optional, default to 1.
    },
    small: {
      breakpoint: { max: 700, min: 0 },
      items: 1,
      slidesToSlide: 1, // optional, default to 1.
    },
  };

  return (
    <>
      <h1>Facilities</h1>

      <div className="facilities-container">
          <div className="card"> 
              <img src="aarogya-kendra-clipart.jpeg" alt="Aarogya Kendra"/>
              <div className="facility-name">Aarogya Kendra</div>
          </div>
          <div className="card">
              <img src="niwara-clipart.png" alt="Niwara"/>
              <div className="facility-name">Niwara</div>
          </div>
      </div>
    </>

  );
};

export default Facilities;
