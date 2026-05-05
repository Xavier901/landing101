import React from "react";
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
} from "@mui/material";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import MenuIcon from "@mui/icons-material/Menu";

const navItems = ["Portfolio", "Contact", "About"];

function NavBar() {
  const [open, setOpen] = React.useState(false);

  const handleDrawerToogle = () => {
    setOpen((prevState) => !prevState);
  };

  const drawer = (
    <Box onClick={handleDrawerToogle} sx={{ textAlign: "center" }}>
      <Typography variant="h6" color="black">
        Brand
      </Typography>
      <Divider />
      <List>
        {navItems.map((item) => (
          <ListItem key={item}>
            <ListItemButton>
              <ListItemText primary={item} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      <AppBar component="nav" color="#2c3e50">
        <Toolbar>
          <IconButton
            onClick={handleDrawerToogle}
            sx={{
              display: { xs: "block", sm: "none", md: "none", lg: "none" },
              mr: 2,
            }}
            color="inherit"
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" components="div" sx={{ flexGrow: 1 }}>
            Brand
          </Typography>
          <Box sx={{ display: { xs: "none", sm: "block" } }}>
            {navItems.map((item) => (
              <Button key={item} color="inherit">
                {item}
              </Button>
            ))}
          </Box>
        </Toolbar>
      </AppBar>
      <nav>
        <Drawer
          open={open}
          onClose={handleDrawerToogle}
          variant="temporary"
          sx={{
            display: {
              xs: "block",
              sm: "block",
              md: "none",
              lg: "none",
              xl: "none",
            },
          }}
        >
          {drawer}
        </Drawer>
      </nav>
    </>
  );
}

export default NavBar;
