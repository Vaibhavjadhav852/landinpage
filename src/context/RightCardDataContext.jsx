import React, { createContext } from 'react'

export const RightDataContext = createContext()
const RightCardDataContext = (props) => {
    const cardsData = [
  {
    id: 3,
    category: "Visual Identity",
    title: "Snowscape Haven",
    description: "Crafting a visual identity that mirrors the serenity and allure of a winter sanctuary",
    img: './img6.webp'
  },
  {
    id: 4,
    category: "3D Animation",
    title: "Nocturnal Symphony",
    description: "Through 3D artistry, we orchestrate an animated ode to the evening, a dance of shadows and dreams",
    img: './img7.webp'
  }
];

  return (
    <RightDataContext.Provider value={cardsData}>{props.children}</RightDataContext.Provider>
  )
}

export default RightCardDataContext