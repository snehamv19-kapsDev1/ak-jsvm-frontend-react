import React, { useEffect, useRef, useState } from 'react';

// const ImageSlider = () => {

  const ImageSlider = ({ images }) => {

  const [next, setNext] = useState(0);
  const ref = useRef(null);

  const handleNext = () => {
    setNext((previousValue) =>
      previousValue === images.length - 1 ? 0 : previousValue + 1
    );
  };

  const handlePre = () => {
    setNext((previousValue) =>
      previousValue === 0 ? images.length - 1 : previousValue - 1
    );
  };

  useEffect(() => {
    ref.current = setInterval(handleNext, 2000); // autoplay every 2s
    return () => clearInterval(ref.current);
  }, []);

  return (
    <div
      className="container"
      onMouseEnter={() => clearInterval(ref.current)}
      onMouseLeave={() => (ref.current = setInterval(handleNext, 1000))}
    >
      <div className="left-btn">
        <button onClick={handlePre}>{"<"}</button>
      </div>

      <img src={images[next]} alt="slider" />

      <div className="right-btn">
        <button onClick={handleNext}>{">"}</button>
      </div>
    </div>
  );
};

export default ImageSlider;
