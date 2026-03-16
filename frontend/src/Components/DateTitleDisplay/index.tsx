import { Box, Button, Typography } from "@mui/material";
import React from "react";

const DateTitleDisplay = ({ year, date }: { year: string; date: string }) => {
  return (
    <Box
      sx={{
        padding: 3,
      }}
    >
      <Typography variant="h3" fontWeight={700} sx={{ lineHeight: 1 }}>
        {year}
      </Typography>

      <Typography variant="h2" color="#ce93d8" sx={{ mt: 1 }}>
        {date}
      </Typography>
    </Box>
  );
};

export default DateTitleDisplay;
