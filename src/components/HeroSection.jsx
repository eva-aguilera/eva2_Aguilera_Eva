import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import backgroundImage from '../assets/muni.png'; // ⬅️ Importa la imagen aquí

const HeroSection = () => {
  return (
    <Box
      sx={{
        backgroundImage: `url(${backgroundImage})`, // ⬅️ Usa la variable aquí
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '60vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        color: 'white',
        textAlign: 'center',
        textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
        p: 2,
      }}
    >
      <Typography variant="h2" gutterBottom>
        Cholchol Avanza Contigo
      </Typography>
      <Typography variant="h5" sx={{ mb: 4 }}>
        Trabajamos por una comuna mejor.
      </Typography>
      <Button variant="contained" color="primary" size="large">
        Conoce nuestros servicios
      </Button>
    </Box>
  );
};

export default HeroSection;