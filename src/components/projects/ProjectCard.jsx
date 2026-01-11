import React from 'react'

const ProjectCard = (props) => {
  return (
          <div className="project-top">

    <div className="project-card">
                        <div className="image">
                        <i className="ri-arrow-right-up-long-line"></i>
                        <img src={props.img} alt="" />
                        <button>{props.category}</button>
                    </div>
                    <div className="project-bottom">
                        <h3>{props.title}</h3>
                        <p>{props.description}</p>
                    </div>
                    </div>
                    </div>
  )
}

export default ProjectCard