import React from "react";
import "./ImageCollage.css";

const images = [
  "https://picsum.photos/id/1018/400/300",
  "https://picsum.photos/id/1015/300/500",
  "https://picsum.photos/id/1021/450/350",
  "https://picsum.photos/id/1025/500/400",
  "https://picsum.photos/id/1032/300/300",
  "https://picsum.photos/id/1043/350/450",
  "https://picsum.photos/id/1050/400/400"
];

export default function ImageCollage({ images }) {
  return (
    // <div className="collage-container">
    //   {images.map((src, idx) => (
    //     <div key={idx} className="collage-item">
    //       <img src={src} alt={`Collage ${idx}`} />
    //     </div>
    //   ))}
    // </div>

    <div className="grid-collage">
    {images.map((src, idx) => (
      <div key={idx} className="grid-item">
        <img src={src} alt={`Collage ${idx}`} />
      </div>
    ))}
  </div>
  );
}
