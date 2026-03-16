import React from "react";
import { ThemeProvider, CssBaseline } from "@mui/material";
import theme from "@/src/theme";

const MUIProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
};

export default MUIProvider;
