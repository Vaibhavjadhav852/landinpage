import { useContext } from "react";
import ProjectCard from "./ProjectCard";
import { LeftDataContext } from "../../context/LeftCardDataContext";
import { RightDataContext } from "../../context/RightCardDataContext";
import ProjectTop from "./ProjectTop";

const Project = () => {
  const data = useContext(LeftDataContext);

  const dataSecond = useContext(RightDataContext);
  console.log(dataSecond);

  return (
    <div className="project">
      <ProjectTop />
      <div className="project-center">
        <div className="project-left">
          {data.map((elem, idx) => {
            return <ProjectCard key={idx} category={elem.category} title={elem.title} description={elem.description} img={elem.img} />;
          })}
        </div>
        <div className="project-right">
          {dataSecond.map((elem, idx) => {
            return <ProjectCard key={idx} category={elem.category} title={elem.title} description={elem.description} img={elem.img} />;
          })}
        </div>
      </div>
    </div>
  );
};

export default Project;
