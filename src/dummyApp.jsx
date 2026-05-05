import React from "react";

// import Navbar from './components/Navbar'
import { Box } from "@mui/material";
import CssBaseline from "@mui/material/CssBaseline";

import { createTheme } from "@mui/material/styles";

import Contact from "./pages/contact";
import About from "./pages/about";
import Portfolio from "./pages/portfolio";
import NavBar from "./pages/navbar";
import Header from "./pages/header";
import Footer from "./pages/footer";
// const theme = createTheme();
// console.log(theme);

function App() {
  return (
    <>
      <NavBar />
      <Box>
        <CssBaseline />
        <Header />
        <Portfolio />
        <About />
        <Contact />
        <Footer />
      </Box>
    </>
  );
}

export default App;
