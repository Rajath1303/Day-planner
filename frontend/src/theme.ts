'use client'

import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",
    background: {
      default: "#0d0d0d",   // full page
      paper: "#1a1a1a",     // cards
    },
    primary: {
      main: "#e0e0e0",
    },
    text: {
      primary: "#ffffff",
      secondary: "#9e9e9e",
    },
    divider: "#2a2a2a",
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          backgroundColor: "#1a1a1a",
          color: "#ffffff",
          "&:hover": {
            backgroundColor: "#8a8a8a", // slightly darker on hover
          },
        },
      },
    },
    MuiStepIcon: {
    styleOverrides: {
      root: {
        color: "#ffffff", // 👈 Incomplete circle
        "& .MuiStepIcon-text": {
          fill: "#000000", // 👈 Incomplete number color
        },

        "&.Mui-active": {
          color: "#ce93d8",
        },
        "&.Mui-active .MuiStepIcon-text": {
          fill: "#ffffff",
        },

        "&.Mui-completed": {
          color: "#ffffff",
        },
        "&.Mui-completed .MuiStepIcon-text": {
          fill: "#000000", // 👈 Completed icon color
        },
      },
    },
  },
  },
});

export default theme;
