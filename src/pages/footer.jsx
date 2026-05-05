import React from "react";
import {
  Box,
  Typography,
  Container,
  Grid,
  Stack,
  IconButton,
} from "@mui/material";

import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import GoogleIcon from "@mui/icons-material/Google";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

const socialIcons = [
  { icon: <FacebookIcon />, url: "#", label: "Facebook" },
  { icon: <GoogleIcon />, url: "#", label: "Google+" },
  { icon: <TwitterIcon />, url: "#", label: "Twitter" },
  { icon: <LinkedInIcon />, url: "#", label: "LinkedIn" },
];

function Footer() {
  return (
    <Box component="footer" sx={{ bgcolor: "#2c3e50", color: "white" }}>
      {/* Main Footer Content */}
      <Container maxWidth="md" sx={{ py: 5 }}>
        <Grid container spacing={4}>
          {/* Location Section */}
          <Grid item xs={12} md={4}>
            <Box sx={{ textAlign: "center" }}>
              <Typography
                variant="h6"
                sx={{
                  mb: 3,
                  textTransform: "uppercase",
                  fontWeight: "bold",
                  fontSize: "1.25rem",
                }}
              >
                Location
              </Typography>
              <Typography variant="body2" sx={{ lineHeight: 1.8 }}>
                2215 John Daniel Drive
                <br />
                Clark, MO 65243
              </Typography>
            </Box>
          </Grid>

          {/* Around the Web Section */}
          <Grid item xs={12} md={4}>
            <Box sx={{ textAlign: "center" }}>
              <Typography
                variant="h6"
                sx={{
                  mb: 3,
                  textTransform: "uppercase",
                  fontWeight: "bold",
                  fontSize: "1.25rem",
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
                    aria-label={social.label}
                    sx={{
                      color: "white",
                      border: "2px solid white",
                      width: "3rem",
                      height: "3rem",
                      transition: "all 0.3s ease",
                      "&:hover": {
                        bgcolor: "rgba(255, 255, 255, 0.1)",
                        transform: "scale(1.05)",
                      },
                    }}
                  >
                    {social.icon}
                  </IconButton>
                ))}
              </Stack>
            </Box>
          </Grid>

          {/* About Freelancer Section */}
          <Grid item xs={12} md={4}>
            <Box sx={{ textAlign: "center" }}>
              <Typography
                variant="h6"
                sx={{
                  mb: 3,
                  textTransform: "uppercase",
                  fontWeight: "bold",
                  fontSize: "1.25rem",
                }}
              >
                About Freelancer
              </Typography>
              <Typography variant="body2" sx={{ lineHeight: 1.8 }}>
                Freelance is a free to use, open source Bootstrap theme.
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* Copyright Section */}
      <Box sx={{ bgcolor: "#1a252f", py: 3 }}>
        <Container maxWidth="lg">
          <Typography
            variant="body2"
            sx={{
              textAlign: "center",
              fontSize: "0.875rem",
              opacity: 0.9,
            }}
          >
            Copyright © Your Brand 2026
          </Typography>
        </Container>
      </Box>
    </Box>
  );
}

export default Footer;
