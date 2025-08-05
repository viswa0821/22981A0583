import React from 'react';
import { Box, Typography } from '@mui/material';

export default function StatisticsPage() {
  return (
    <Box sx={{ mt: 5, mx: 'auto', maxWidth: 600 }}>
      <Typography variant="h4" gutterBottom>
        Statistics Page
      </Typography>
      <Typography>
        This page will show stats of short links (to be implemented).
      </Typography>
    </Box>
  );
}
