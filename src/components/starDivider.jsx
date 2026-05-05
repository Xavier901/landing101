import React from "react";
import { Box } from "@mui/material";

function StarDivider({
  maxWidth = "15rem",
  borderColor = "white",
  starColor = "white",
  bgColor = "#18bc9c",
  starSize = "2em",
  marginY = 4,
}) {
  return (
    <Box
      sx={{
        maxWidth: maxWidth,
        mx: "auto",
        my: marginY,
        position: "relative",
        borderTop: `0.25rem solid ${borderColor}`,
        "&::after": {
          content: '"★"',
          position: "absolute",
          top: "-0.8em",
          left: "50%",
          transform: "translateX(-50%)",
          display: "inline-block",
          padding: "0 0.25em",
          fontFamily: "FontAwesome",
          fontSize: starSize,
          color: starColor,
          backgroundColor: bgColor,
        },
      }}
    />
  );
}

export default StarDivider;
