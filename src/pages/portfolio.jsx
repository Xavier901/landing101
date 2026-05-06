import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Container,
  Grid,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Button,
} from "@mui/material";
import { supabase } from "../lib/supabase";
import IconButton from "@mui/material/IconButton";
import SearchIcon from "@mui/icons-material/Search";
import StarDivider from "../components/starDivider";

// import cabinImg from "../assets/img/portfolio/cabin.png";
// import cakeImg from "../assets/img/portfolio/cake.png";
// import circusImg from "../assets/img/portfolio/circus.png";
// import gameImg from "../assets/img/portfolio/game.png";
// import safeImg from "../assets/img/portfolio/safe.png";
// import submarineImg from "../assets/img/portfolio/submarine.png";

// const portfolioItems = [
//   {
//     id: 1,
//     name: "Cabin",
//     image: cabinImg,
//     description:
//       "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Mollitia neque assumenda ipsam nihil, molestias magnam, recusandae quos quis inventore quisquam velit asperiores, vitae? Reprehenderit soluta, eos quod consequuntur itaque. Nam.",
//   },
//   {
//     id: 2,
//     name: "Cake",
//     image: cakeImg,
//     description:
//       "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Mollitia neque assumenda ipsam nihil, molestias magnam, recusandae quos quis inventore quisquam velit asperiores, vitae? Reprehenderit soluta, eos quod consequuntur itaque. Nam.",
//   },
//   {
//     id: 3,
//     name: "Circus",
//     image: circusImg,
//     description:
//       "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Mollitia neque assumenda ipsam nihil, molestias magnam, recusandae quos quis inventore quisquam velit asperiores, vitae? Reprehenderit soluta, eos quod consequuntur itaque. Nam.",
//   },

//   {
//     id: 4,
//     name: "Game",
//     image: gameImg,
//     description:
//       "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Mollitia neque assumenda ipsam nihil, molestias magnam, recusandae quos quis inventore quisquam velit asperiores, vitae? Reprehenderit soluta, eos quod consequuntur itaque. Nam.",
//   },
//   {
//     id: 5,
//     name: "Safe",
//     image: safeImg,
//     description:
//       "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Mollitia neque assumenda ipsam nihil, molestias magnam, recusandae quos quis inventore quisquam velit asperiores, vitae? Reprehenderit soluta, eos quod consequuntur itaque. Nam.",
//   },
//   {
//     id: 6,
//     name: "Submarine",
//     image: submarineImg,
//     description:
//       "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Mollitia neque assumenda ipsam nihil, molestias magnam, recusandae quos quis inventore quisquam velit asperiores, vitae? Reprehenderit soluta, eos quod consequuntur itaque. Nam.",
//   },
//   {
//     id: 7,
//     name: "Game",
//     image: submarineImg,
//     description:
//       "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Mollitia neque assumenda ipsam nihil, molestias magnam, recusandae quos quis inventore quisquam velit asperiores, vitae? Reprehenderit soluta, eos quod consequuntur itaque. Nam.",
//   },
//   {
//     id: 8,
//     name: "Safe",
//     image: submarineImg,
//     description:
//       "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Mollitia neque assumenda ipsam nihil, molestias magnam, recusandae quos quis inventore quisquam velit asperiores, vitae? Reprehenderit soluta, eos quod consequuntur itaque. Nam.",
//   },
//   {
//     id: 9,
//     name: "Submarine",
//     image: submarineImg,
//     description:
//       "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Mollitia neque assumenda ipsam nihil, molestias magnam, recusandae quos quis inventore quisquam velit asperiores, vitae? Reprehenderit soluta, eos quod consequuntur itaque. Nam.",
//   },
// ];

function Portfolio() {
  const [portfolioItems, setPortfolioItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPortfolioItems = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from("portfolio_items")
        .select("*");

      if (error) throw error;
      setPortfolioItems(data);
    } catch (err) {
      console.error("Error fetching portfolio:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPortfolioItems();
  }, []);

  if (loading) {
    return <div className="text-center py-10">Loading portfolio...</div>;
  }

  if (error) {
    return <div className="text-center py-10 text-red-500">Error: {error}</div>;
  }
  console.log("Rendering with:", portfolioItems);

  return (
    <>
      {/* Portfolio */}
      <Box id="portfolio" component="section" sx={{ py: 6 }}>
        <Container maxWidth="md">
          <Typography
            variant="h2"
            color="secondary"
            sx={{ textAlign: "center" }}
          >
            Portfolio
          </Typography>
          {/* Star divider - dark version */}

          <Box
            sx={{
              maxWidth: "15rem",
              mx: "auto",
              my: 4,
              position: "relative",
              borderTop: "0.25rem solid #2c3e50",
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
                color: "#2c3e50",
                backgroundColor: "white",
              },
            }}
          />
          <Box sx={{ flexGrow: 1, p: 2 }}>
            <Grid container spacing={4}>
              {portfolioItems.map((item) => (
                <Grid
                  key={item.id}
                  components="div"
                  size={{
                    xs: 12,
                    sm: 6,
                    md: 4,
                    lg: 4,
                  }}
                  sx={{ minHeight: 100 }}
                >
                  <Card sx={{ maxWidth: 345 }}>
                    <CardMedia
                      component="img"
                      alt={item.name}
                      height="140"
                      image={item.image_url}
                    />
                    <CardContent>
                      <Typography gutterBottom variant="h5" component="div">
                        Lizard
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ color: "text.secondary" }}
                      >
                        {item.description}
                      </Typography>
                    </CardContent>
                    <CardActions>
                      <Button size="small">Share</Button>
                      <Button size="small">Learn More</Button>
                    </CardActions>
                  </Card>
                  {/* <Card
                    sx={{
                      position: "relative",
                      curser: "pointer",
                      overflow: "hidden",
                      maxWidth: "25rem",
                      mx: "auto",
                      mb: { xs: 3, md: 0 },
                      "&:hover .overlay": {
                        opacity: 1,
                      },
                    }}
                  >
                    <CardMedia
                      component="img"
                      image={item.image_url}
                      alt={item.name}
                      sx={{ width: "100%", height: "auto" }}
                    />
                    <Box
                      sx={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        bgcolor: "rgba(24, 188, 156, 0.9)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        opacity: 0,
                        transition: "opacity 0.5s ease",
                      }}
                    >
                      <IconButton
                        sx={{ color: "white", transform: "scale(2)" }}
                      >
                        <SearchIcon sx={{ fontSize: "1.5rem" }} />
                      </IconButton>
                    </Box>
                  </Card> */}
                </Grid>
              ))}
            </Grid>
          </Box>
        </Container>
      </Box>
    </>
  );
}

export default Portfolio;
