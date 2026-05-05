import React from "react";
import { Outlet } from "react-router-dom";
import { Box, CssBaseline } from "@mui/material";
import NavBar from "./navbar";
import Footer from "./footer";

function Layout() {
  return (
    <>
      <CssBaseline />
      <NavBar />
      <Box component="main">
        <Outlet /> {/* This is where route components will render */}
      </Box>
      <Footer />
    </>
  );
}

export default Layout;
