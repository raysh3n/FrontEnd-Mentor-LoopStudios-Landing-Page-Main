import "./App.css";
import Hero from "./components/Hero.jsx";
import Navbar from "./components/Navbar.jsx";
import Section from "./components/Section.jsx";
import Creations from "./components/Creations.jsx";
import Footer from "./components/Footer.jsx";

import { useState } from "react";
import { useEffect } from "react";

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  //everytime the isMobileMenuOpen gets updated, it will rerender this App component, so just check if have or not, then do accordingly to prevent scrolling by reaching out to the body element through useEffect
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.classList.add("disable-scroll");
    } else {
      document.body.classList.remove("disable-scroll");
    }
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const handleResize = () => {
      console.log("resized");
      if (window.innerWidth >= 768) setIsMobileMenuOpen(false);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize); //clean up to prevent multiple addevent listener. cleanup will be triggered when unmounted. When your component mounts, useEffect runs and attaches the "resize" listener.If you don’t remove that listener when the component unmounts, it stays in memory even though the component is gone.If the component mounts again, you get extra listeners stacking up → leading to duplicate calls and performance issues.
  }, []);

  function handleToggleNav() {
    console.log("hi");
    setIsMobileMenuOpen(!isMobileMenuOpen);
  }

  return (
    <div>
      <Hero isMobileMenuOpen={isMobileMenuOpen}>
        <Navbar
          isMobileMenuOpen={isMobileMenuOpen}
          handleToggleNav={handleToggleNav}
        />
      </Hero>
      <Section />
      <Creations />
      <Footer />
    </div>
  );
}

export default App;
