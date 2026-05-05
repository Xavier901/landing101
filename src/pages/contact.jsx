import React from "react";
import {
  Box,
  Typography,
  Container,
  Grid,
  Card,
  CardMedia,
  TextField,
  Button,
} from "@mui/material";
import StarDivider from "../components/starDivider";

function Contact() {
  return (
    <Box id="contact" component="section" sx={{ py: 6, bgcolor: "#ffffff" }}>
      <Container>
        <Typography variant="h2" color="secondary" sx={{ textAlign: "center" }}>
          Contact Me
        </Typography>
        {/* Star divider - dark version */}
        <StarDivider
          {...{
            borderColor: "#2c3e50",
            starColor: "#2c3e50",
            bgColor: "white",
          }}
        />

        <Grid container sx={{ justifyContent: "center" }}>
          <Grid
            size={{
              xs: 12,
              md: 12,
              lg: 8,
            }}
          >
            <Box
              component="form"
              sx={{ "& .MuiTextField-root": { m: 1 } }}
              noValidate
              autoComplete="off"
            >
              <TextField
                id="filled-name"
                label="Name "
                type="Name"
                variant="filled"
                fullWidth // This makes it expand to full container width
              />
              <TextField
                id="filled-mail"
                label="Email"
                type="Email"
                variant="filled"
                fullWidth // This makes it expand to full container width
              />
              <TextField
                id="filled-phone"
                label="Phone number"
                type="Phone number"
                variant="filled"
                fullWidth // This makes it expand to full container width
              />
              <TextField
                id="filled-multiline-static"
                label="Message"
                multiline
                rows={4}
                variant="filled"
                fullWidth
              />
              <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
                <Button variant="contained" size="large" fullWidth>
                  Send
                </Button>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

export default Contact;
