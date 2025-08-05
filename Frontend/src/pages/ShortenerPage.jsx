// ShortenerPage.jsx
import React, { useState } from 'react';
import { TextField, Button, Box, Typography, Alert } from '@mui/material';

export default function ShortenerPage() {
  const [url, setUrl] = useState('');
  const [shortened, setShortened] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = () => {
    if (!url.startsWith('http')) {
      setError('Invalid URL');
      return;
    }

    // Simulated success
    setShortened('https://short.url/abcd');
    setError('');
  };

  return (
    <Box sx={{ maxWidth: 600, mx: 'auto', mt: 5 }}>
      <Typography variant="h4" gutterBottom>URL Shortener</Typography>

      <TextField
        label="Long URL"
        fullWidth
        margin="normal"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />

      <Button variant="contained" onClick={handleSubmit}>Shorten</Button>

      {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
      {shortened && <Alert severity="success" sx={{ mt: 2 }}>Short URL: {shortened}</Alert>}
    </Box>
  );
}
