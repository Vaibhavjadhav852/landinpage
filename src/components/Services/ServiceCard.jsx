import React from 'react'
import ServiceCardTop from './ServiceCardTop'

const ServiceCard = () => {
  return (
    <div className="card">
          <ServiceCardTop />
          <div className="divider"></div>
          <p>
            Bring your ideas to life through dynamic visuals and engaging
            animations.
          </p>
          <img src="./img3.png" alt="" />
        </div>
  )
}

export default ServiceCard