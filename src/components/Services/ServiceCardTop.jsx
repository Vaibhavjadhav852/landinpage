import React, { useContext } from 'react'
import { cardDataContext } from '../../context/CardContext'

const ServiceCardTop = () => {

  const data = useContext(cardDataContext)

  return (
    <div className="card-top">
            <h3>Motion <br /> Graphics</h3>
            <i className="ri-arrow-right-up-long-line"></i>
          </div>
  )
}

export default ServiceCardTop