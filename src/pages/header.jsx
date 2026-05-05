import React from "react";
import profile from "../assets/profile.jpg";
import { Box, Avatar, Typography, Container } from "@mui/material";

function Header() {
  return (
    <>
      {/* Header page */}
      <Box
        id="page-top"
        component="header"
        className="masthead"
        sx={{
          bgcolor: "#18bc9c",
          color: "white",
          textAlign: "center",
          pt: { xs: "calc(6rem + 72px)", md: "calc(6rem + 106px)" },
          pb: 6,
        }}
      >
        <Container
          sx={{
            maxWidth: {
              xs: "100%",
              sm: "600px",
              md: "900px",
              lg: "1200px",
              xl: "1536px",
            },
          }}
        >
          <Avatar
            src={profile}
            alt="Profile"
            sx={{
              width: { xs: 150, md: 250 },
              height: { xs: 150, md: 250 },
              margin: "0 auto",
              mb: 5,
            }}
          />

          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: "3rem", md: "4.75rem" },
              lineHeight: { xs: "3rem", md: "4rem" },
              mb: 2,
            }}
          >
            John Daniel
          </Typography>
          {/* Star Devider */}
          <Box
            sx={{
              maxWidth: "15rem",
              mx: "auto",
              my: 4,
              position: "relative",
              borderTop: "0.25rem solid white",
              "&::after": {
                content: '"★"',
                position: "absolute",
                top: "-0.8em",
                left: "50%",
                transform: "translateX(-50%)",
                display: "inline-block",
                padding: "0 0.25em",
                fontFamily: "FontAwesome",
                fontSize: "2em",
                color: "white",
                backgroundColor: "#18bc9c",
              },
            }}
          />

          <Typography
            variant="h5"
            sx={{
              fontSize: { xs: "1.3rem", md: "1.75rem" },
              fontWeight: 300,
              fontFamily:
                'Lato, "Helvetica Neue", Helvetica, Arial, sans-serif',
            }}
          >
            Web Developer - Graphic Artist - User Experience Designer
          </Typography>
        </Container>
      </Box>
    </>
  );
}

export default Header;
