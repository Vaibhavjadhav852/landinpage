import React from "react";
import HomeBtn from "./HomeBtn";
import HeroContent from "./HeroContent";
import HeroBottom from "./HeroBottom";

const Hero = () => {
  return (
    <div className="hero">
      <HomeBtn />
      <HeroContent />
      <HeroBottom />
    </div>
  );
};

export default Hero;
