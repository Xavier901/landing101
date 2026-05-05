import React, { useRef } from "react";
import { Box } from "@mui/material";
import CssBaseline from "@mui/material/CssBaseline";
import Contact from "./pages/contact";
import About from "./pages/about";
import Portfolio from "./pages/portfolio";
import NavBar from "./pages/navbar";
import Header from "./pages/header";
import Footer from "./pages/footer";

function App() {
  // Create refs for each section
  const homeRef = useRef(null);
  const portfolioRef = useRef(null);
  const aboutRef = useRef(null);
  const contactRef = useRef(null);

  const sectionRefs = {
    home: homeRef,
    portfolio: portfolioRef,
    about: aboutRef,
    contact: contactRef,
  };

  return (
    <>
      <NavBar sectionRefs={sectionRefs} />
      <Box>
        <CssBaseline />

        <div ref={homeRef}>
          <Header />
        </div>

        <div ref={portfolioRef}>
          <Portfolio />
        </div>

        <div ref={aboutRef}>
          <About />
        </div>

        <div ref={contactRef}>
          <Contact />
        </div>

        <Footer />
      </Box>
    </>
  );
}

export default App;
