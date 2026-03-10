import React, { useEffect } from "react";
// switched to single-page layout; removed react-router
import Home from "./pages/Home";
import Project from "./pages/Project";
import Skills from "./pages/Skills";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Navbar from "./components/Navbar";

function App() {
   
  return (
    <div>
      <Navbar />

      {/* Each component is wrapped in a section with a matching id */}
      <section id="home">
        <Home />
      </section>
      <section id="skills">
        <Skills />
      </section>
      <section id="about">
        <About />
      </section>

      <section id="projects">
        <Project />
      </section>

      <section id="contact">
        <Contact />
      </section>
    </div>
  );
}

export default App;
