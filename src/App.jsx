import React from "react";
import NavBar from "./components/NavBar";
import Hero from "./components/home/Hero";
import Services from "./components/Services/Services";
import CardContext from "./context/CardContext";
import Project from "./components/projects/Project";
import LeftCardDataContext from "./context/LeftCardDataContext";
import RightCardDataContext from "./context/RightCardDataContext";
import Footer from "./components/footer/Footer";

const App = () => {
  return (
    <div>
      <NavBar />
      <Hero />
      <Services />
      <RightCardDataContext>
        <LeftCardDataContext>
          <Project />
        </LeftCardDataContext>
      </RightCardDataContext>
      <Footer />
    </div>
  );
};

export default App;
