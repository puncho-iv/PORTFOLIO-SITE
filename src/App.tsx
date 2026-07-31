import About from "./components/About/About";
import Contact from "./components/Contact/Contacts";
import Footer from "./components/Footer/Footer";
import Hero from "./components/Hero/Hero";
import Navbar from "./components/Navbar/Navbar";
import Projects from "./components/Project/Projects";
import Skills from "./components/Skills/Skills";

function App() {
  return (
    <>
      <Navbar />

     <Hero />

  <About />

      <Skills />

   <Projects />

            {/*   <Services /> */}

      <Contact />

      <Footer />
    </>
  );
}

export default App;