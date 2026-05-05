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
  Alert,
  Snackbar,
  CircularProgress,
} from "@mui/material";
import StarDivider from "../components/starDivider";

function Contact() {

  const formRef= React.useRef(null);
  const [submitted,setSubmitted]=React.useState(false);
  const [loading,setLoading]=React.useState(false);
  const [error,setError]=React.useState(false);

  const handleSubmit=async(e)=>{
    e.preventDefault();

    setLoading(true);

    const formData=new FormData(formRef.current);

    try{
      const response=await fetch("https://formsubmit.co/ajax/bapimahalik51@gmail.com",{
        method:'POST',
        body:formData,
        headers:{
          'Accept':'application/json'
        }
      });
      const data=await response.json();
      if( data.success === 'true'|| response.ok)
      {
        setSubmitted(true);
        formRef.current.reset();
      }else{
        setError(true);
      }
    }catch(err){
      setError(true);
    }finally{
      setLoading(false);

      // Hide success message after 5 seconds
      setTimeout(() => {
        setSubmitted(false);
      }, 5000);

      // Hide error message after 5 seconds
      setTimeout(() => {
        setError(false);
      }, 5000);

    }
  };

  const handleCloseSnackbar=()=>{
    setSubmitted(false);
    setError(false);
  };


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
              ref={formRef}
              action="https://formsubmit.co/bapimahalik51@gmail.com"
              method="POST"
              onSubmit={handleSubmit}
              sx={{ "& .MuiTextField-root": { m: 1 } }}
              noValidate
              autoComplete="off"
            >
               {/* Honeypot field to prevent spam (hidden from users) */}
              <input type="text" name="_honey" style={{ display: 'none' }} />
              
              {/* Disable captcha (optional) */}
              <input type="hidden" name="_captcha" value="false" />
              
              {/* Success page redirect (optional - keeps user on same page) */}
              <input type="hidden" name="_next" value="https://yourwebsite.com/thank-you" />
              
              {/* Subject line for the email */}
              <input type="hidden" name="_subject" value="New Contact Form Submission!" />
              
              {/* Template styling (optional - makes email look nicer) */}
              <input type="hidden" name="_template" value="table" />

              {/* IMPORTANT: Each TextField NEEDS a name attribute */}
              <TextField
                id="filled-name"
                label="Name"
                name="name"           // ← CRITICAL: This tells FormSubmit the field name
                type="text"
                variant="filled"
                fullWidth
                required
              />
              <TextField
                id="filled-mail"
                label="Email"
                name="email"          // ← CRITICAL: This tells FormSubmit the field name
                type="email"
                variant="filled"
                fullWidth
                required
              />
              <TextField
                id="filled-phone"
                label="Phone number"
                name="phone"          // ← CRITICAL: This tells FormSubmit the field name
                type="tel"
                variant="filled"
                fullWidth
              />
              <TextField
                id="filled-multiline-static"
                label="Message"
                name="message"        // ← CRITICAL: This tells FormSubmit the field name
                multiline
                rows={4}
                variant="filled"
                fullWidth
                required
              />
              <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
                <Button 
                  variant="contained" 
                  size="large" 
                  fullWidth
                  type="submit"
                  disabled={loading}
                  sx={{ 
                    bgcolor: "#2c3e50",
                    "&:hover": { bgcolor: "#1a252f" }
                  }}
                >
                  {loading ? <CircularProgress size={24} color="inherit" /> : "Send Message"}
                </Button>
              </Box>
            </Box>
          </Grid>
        </Grid>

        {/* Success Snackbar */}
        <Snackbar
          open={submitted}
          autoHideDuration={5000}
          onClose={handleCloseSnackbar}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        >
          <Alert onClose={handleCloseSnackbar} severity="success" sx={{ width: '100%' }}>
          ✓ Message sent successfully! I'll get back to you soon.
          </Alert>
        </Snackbar>

        {/* Error Snackbar */}
        <Snackbar
          open={error}
          autoHideDuration={5000}
          onClose={handleCloseSnackbar}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        >
          <Alert onClose={handleCloseSnackbar} severity="error" sx={{ width: '100%' }}>
          ✗ Something went wrong. Please try again or email me directly.
          </Alert>
        </Snackbar>
      </Container>
    </Box>
  );
}

export default Contact;
