import { createContext } from "react";

export const LeftDataContext = createContext();

const cardsData = [
  {
    id: 1,
    category: "2D Animation",
    title: "The Lighthouse",
    description: "Adding a new dimension to projects through thoughtfully designed 2D animations",
    img: './img4.webp'
  },
  {
    id: 2,
    category: "Motion Graphics",
    title: "Navigating Possibilities",
    description: "Motion graphics breathe life into the project, blending direction and creativity",
    img: './img5.webp'
  }
];

const LeftCardDataContext = (props) => {
  return <LeftDataContext.Provider value={cardsData}>{props.children}</LeftDataContext.Provider>;
};

export default LeftCardDataContext;
