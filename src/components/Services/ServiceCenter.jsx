import React from "react";
import ServiceCard from "./ServiceCard";
import ServiceCard2 from "./ServiceCard2";

const ServiceCenter = () => {
  return (
    <div className="service-center">
      <ServiceCard />
      <ServiceCard2 />
      <ServiceCard />
    </div>
  );
};

export default ServiceCenter;
