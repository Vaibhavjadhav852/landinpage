import React from "react";

const HeroContent = () => {
  return (
    <div>
      <img id="img1" src="./img1.png" alt="" />
      <p>Igniting the Spark of Inspiration</p>
      <h1>
        Unleash Your <br /> Brand{" "}
        <span className="icon">
          {" "}
          <i className="ri-shining-fill"></i>
        </span>{" "}
        with Our <br /> <span className="magico">Magico</span> Design
      </h1>
      <img id="img2" src="./img2.png" alt="" />
    </div>
  );
};

export default HeroContent;
