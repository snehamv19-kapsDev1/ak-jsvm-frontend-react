import React from "react";
import "./mc.css";

const MasonryCollage = ({ images, columnBase = 1 }) => {
  return (
        <div className="masonry">
          {images.map((src, idx) => (
            <img key={idx} src={src} alt={`masonry-${idx}`} />
          ))}
        </div>
    );
};

export default MasonryCollage;
