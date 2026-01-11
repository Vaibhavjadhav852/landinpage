import { createContext } from "react"


export const cardDataContext = createContext()

const CardContext = (props) => {
  
    const data = [{
        title: `Visual Identity`,
        discription: "Shape a unique brand persona through our comprehensive Visual Identity solutions.",
    },{
        title: 'Motion Graphics',
        discription: "Bring your ideas to life through dynamic visuals and engaging animations.",
    }]

  return (
    <cardDataContext.Provider value={data}>
        {props.children}
    </cardDataContext.Provider>
  )
}

export default CardContext