import React from "react";
import { Box, Typography, Container, Grid, Button } from "@mui/material";
import StarDivider from "../components/starDivider";
import DownloadIcon from "@mui/icons-material/Download";

function About() {
  return (
    <Box
      id="about"
      component="section"
      sx={{ bgcolor: "#18bc9c", color: "white", py: 6 }}
    >
      <Container maxWidth="md">
        <Typography variant="h2" color="white" sx={{ textAlign: "center" }}>
          About
        </Typography>

        {/* Star Divider */}
        <StarDivider />

        <Grid container spacing={4} sx={{ mt: 2 }}>
          <Grid xs={12} md={6}>
            <Typography
              variant="body1"
              sx={{ fontSize: "1.25rem", lineHeight: 1.6 }}
            >
              Freelancer is a free bootstrap theme. The download includes the
              complete source files including HTML, CSS, and JavaScript as well
              as optional LESS stylesheets for easy customization.
            </Typography>
          </Grid>
          <Grid xs={12} md={6}>
            <Typography
              variant="body1"
              sx={{ fontSize: "1.25rem", lineHeight: 1.6 }}
            >
              Whether you're a student looking to showcase your work, a
              professional looking to attract clients, or a graphic artist
              looking to share your projects, this template is the perfect
              starting point!
            </Typography>
          </Grid>
        </Grid>

        <Box sx={{ textAlign: "center", mt: 5 }}>
          <Button
            variant="outlined"
            size="large"
            startIcon={<DownloadIcon />}
            sx={{
              color: "white",
              borderColor: "white",
              borderWidth: "2px",
              "&:hover": {
                borderColor: "white",
                borderWidth: "2px",
                bgcolor: "rgba(255, 255, 255, 0.1)",
              },
            }}
          >
            Download Now!
          </Button>
        </Box>
      </Container>
    </Box>
  );
}

export default About;
