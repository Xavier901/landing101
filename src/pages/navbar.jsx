import React, { useState, useEffect, useRef } from "react";
import {
  IconButton,
  Typography,
  Box,
  Divider,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Button,
  Drawer,
  AppBar,
  Toolbar,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

const navItems = ["Home", "Portfolio", "About", "Contact"];

function NavBar({ sectionRefs }) {
  const [open, setOpen] = useState(false);
  const [selectedPage, setSelectedPage] = useState("home");
  const [isTopOfPage, setIsTopOfPage] = useState(true);

  // Smooth scroll function using refs
  const smoothScrollTo = (ref) => {
    if (ref && ref.current) {
      ref.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  // Track scroll position
  useEffect(() => {
    const handleScroll = () => {
      setIsTopOfPage(window.scrollY === 0);

      // Track active section based on scroll position
      const sections = [
        { name: "home", ref: sectionRefs.home },
        { name: "portfolio", ref: sectionRefs.portfolio },
        { name: "about", ref: sectionRefs.about },
        { name: "contact", ref: sectionRefs.contact },
      ];

      const scrollPosition = window.scrollY + 1000;

      for (const section of sections) {
        if (section.ref && section.ref.current) {
          const element = section.ref.current;
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setSelectedPage(section.name);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [sectionRefs]);

  const handleDrawerToggle = () => {
    setOpen((prevState) => !prevState);
  };

  const handleNavigation = (page) => {
    const pageKey = page.toLowerCase() === "home" ? "home" : page.toLowerCase();
    smoothScrollTo(sectionRefs[pageKey]);
    setSelectedPage(pageKey);
    setOpen(false);
  };

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: "center" }}>
      <Typography variant="h6" color="black" sx={{ my: 2 }}>
        My Portfolio
      </Typography>
      <Divider />
      <List>
        {navItems.map((item) => {
          const pageKey =
            item.toLowerCase() === "home" ? "home" : item.toLowerCase();
          return (
            <ListItem key={item} disablePadding>
              <ListItemButton
                sx={{ justifyContent: "center" }}
                onClick={() => handleNavigation(item)}
              >
                <ListItemText
                  primary={item}
                  sx={{
                    textAlign: "center",
                    color: selectedPage === pageKey ? "#f1c40f" : "inherit",
                    fontWeight: selectedPage === pageKey ? "bold" : "normal",
                  }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
    </Box>
  );

  return (
    <>
      <AppBar
        component="nav"
        sx={{
          backgroundColor: isTopOfPage ? "#2c3e50" : "#1a252f",
          boxShadow: isTopOfPage ? "none" : "0px 2px 4px rgba(0,0,0,0.1)",
          transition: "all 0.3s ease",
        }}
      >
        <Toolbar>
          <IconButton
            onClick={handleDrawerToggle}
            sx={{
              display: { xs: "block", sm: "none" },
              mr: 2,
            }}
            color="inherit"
          >
            <MenuIcon />
          </IconButton>
          <Typography
            variant="h6"
            component="div"
            sx={{ flexGrow: 1, cursor: "pointer" }}
            onClick={() => {
              smoothScrollTo(sectionRefs.home);
              setSelectedPage("home");
            }}
          >
            My Portfolio
          </Typography>
          <Box sx={{ display: { xs: "none", sm: "block" } }}>
            {navItems.map((item) => {
              const pageKey =
                item.toLowerCase() === "home" ? "home" : item.toLowerCase();
              return (
                <Button
                  key={item}
                  color="inherit"
                  sx={{
                    mx: 1,
                    borderBottom:
                      selectedPage === pageKey ? "2px solid #f1c40f" : "none",
                    borderRadius: 0,
                    transition: "all 0.3s ease",
                    "&:hover": {
                      color: "#f1c40f",
                    },
                  }}
                  onClick={() => handleNavigation(item)}
                >
                  {item}
                </Button>
              );
            })}
          </Box>
        </Toolbar>
      </AppBar>
      <Drawer
        open={open}
        onClose={handleDrawerToggle}
        variant="temporary"
        anchor="left"
        sx={{
          display: { xs: "block", sm: "none" },
          "& .MuiDrawer-paper": { width: 240 },
        }}
      >
        {drawer}
      </Drawer>
      <Toolbar />
    </>
  );
}

export default NavBar;
