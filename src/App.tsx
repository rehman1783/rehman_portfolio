import { useEffect } from "react";
import LoadingScreen from "./components/LoadingScreen";
import CustomCursor from "./components/CustomCursor";
import ScrollProgress from "./components/ScrollProgress";
import Navbar from "./components/Navbar";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Experience from "./components/sections/Experience";
import Skills from "./components/sections/Skills";
import TechStack from "./components/sections/TechStack";
import Projects from "./components/sections/Projects";
import Services from "./components/sections/Services";
import GitHub from "./components/sections/GitHub";
import Contact from "./components/sections/Contact";
import Footer from "./components/sections/Footer";
import SectionDivider from "./components/SectionDivider";

function App() {
  useEffect(() => {
    // Smooth scroll polyfill behavior
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

  return (
    <div
      style={{
        background: "#030308",
        minHeight: "100vh",
        position: "relative",
      }}
    >
      {/* Loading Screen */}
      <LoadingScreen />

      {/* Custom Cursor (desktop only) */}
      <CustomCursor />

      {/* Scroll Progress Bar */}
      <ScrollProgress />

      {/* Noise overlay for texture */}
      <div className="noise-overlay" />

      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main>
        <Hero />
        <SectionDivider />
        <About />
        <SectionDivider />
        <Experience />
        <SectionDivider />
        <Skills />
        <TechStack />
        <SectionDivider />
        <Projects />
        <SectionDivider />
        <Services />
        <SectionDivider />
        <GitHub />
        <SectionDivider />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
