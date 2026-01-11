import React from "react";
import ServiceTop from "./ServiceTop";
import ServiceCenter from "./ServiceCenter";
import ServiceArrow from "./ServiceArrow";
import ServiceHeading from "./ServiceHeading";

const Services = () => {
  return (
    <div className="service">
      <ServiceTop />
      <ServiceCenter />
      <ServiceArrow />
      <ServiceHeading />    
    </div>
  );
};

export default Services;
