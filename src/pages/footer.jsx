import React from "react";
import {
  Box,
  Typography,
  Container,
  Grid,
  Card,
  CardMedia,
  Stack,
  IconButton,
} from "@mui/material";

import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import GoogleIcon from "@mui/icons-material/Google";
import SportsBasketballIcon from "@mui/icons-material/SportsBasketball";

const socialIcons = [
  { icon: <FacebookIcon />, url: "#", label: "Facebook" },
  { icon: <GoogleIcon />, url: "#", label: "Google+" },
  { icon: <TwitterIcon />, url: "#", label: "Twitter" },
  { icon: <SportsBasketballIcon />, url: "#", label: "Dribbble" },
];

function Footer() {
  return (
    <Box
      component="footer"
      sx={{ bgcolor: "#2c3e50", color: "white", pt: 5, pb: 5 }}
    >
      <Container>
        <Grid container spacing={4}>
          <Grid size={{ xs: 12 }} sx={{ md: 4 }}>
            <Typography
              variant="h6"
              sx={{
                mb: 4,
                textAlign: "center",
                textTransform: "uppercase",
              }}
            >
              Location
            </Typography>
            <Typography variant="body2" sx={{ textAlign: "center" }}>
              2215 John Daniel Drive
              <br />
              Clark, MO 65243
            </Typography>
          </Grid>

          <Grid size={{ xs: 12 }} sx={{ alignItems: "center", md: 4 }}>
            <Typography
              variant="h6"
              sx={{
                textAlign: "center",
                textTransform: "uppercase",
                mb: 4,
              }}
            >
              Around the Web
            </Typography>
            <Stack
              direction="row"
              spacing={2}
              sx={{ justifyContent: "center" }}
            >
              {socialIcons.map((social, index) => (
                <IconButton
                  key={index}
                  href={social.url}
                  target="_blank"
                  sx={{
                    color: "white",
                    border: "2px solid white",
                    width: "3.25rem",
                    height: "3.25rem",
                    fontSize: "1.25rem",
                    borderRadius: "50%",
                    "&:hover": {
                      bgcolor: "rgba(255, 255, 255, 0.1)",
                    },
                  }}
                >
                  {social.icon}
                </IconButton>
              ))}
            </Stack>
          </Grid>

          <Grid size={{ xs: 12 }} sx={{ md: 4 }}>
            <Typography
              variant="h6"
              sx={{
                textAlign: "center",
                textTransform: "uppercase",
                mb: 4,
              }}
            >
              About Freelancer
            </Typography>
            <Typography variant="body2" sx={{ textAlign: "center" }}>
              Freelance is a free to use, open source Bootstrap theme.
            </Typography>
          </Grid>
        </Grid>
      </Container>
      <Box sx={{ bgcolor: "#283848", py: 3, mt: 5 }}>
        <Container>
          <Typography
            variant="body2"
            sx={{ textAlign: "center", fontSize: "0.875rem" }}
          >
            Copyright © portfolio 2026
          </Typography>
        </Container>
      </Box>
    </Box>
  );
}

export default Footer;
