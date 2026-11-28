
import Navbar from "./components/navbar";
import Footer from "./components/Footer";

import Hero from "./sections/Hero";
import About from "./sections/About";

import Projects from "./sections/ProjectsTemp";
import Education from "./sections/Education";
import Experience from "./sections/Experience";


function App() {
  return (
    <>
      <Navbar />

      <main className="pt-20">
        <Hero />
        <About />
        {/*<Skills />*/}
        <Projects />
        <Education />
        <Experience />
        
      </main>

      <Footer />
    </>
  );
}

export default App;
