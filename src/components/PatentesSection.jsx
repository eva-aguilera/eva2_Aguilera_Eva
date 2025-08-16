import React from 'react';
import { Box, Typography, Container, Grid, CardMedia } from '@mui/material';

// 1. Importa todas las imágenes
import formulario1 from '../assets/formulario1.jpg';
import formulario2 from '../assets/formulario3.jpg';
import formato from '../assets/formulario4.jpg';
import requisitos from '../assets/formulario.jpg';

const images = [
  { id: 1, src: formulario1, alt: 'Formulario de Solicitud de Patente' },
  { id: 2, src: formulario2, alt: 'Formulario de Declaración Jurada' },
  { id: 3, src: formato, alt: 'Formato de Opinión de Vecinos' },
  { id: 4, src: requisitos, alt: 'Requisitos para Renovación de Patente' },
];

const PatentesSection = () => {
  return (
    <Box sx={{ py: 6, bgcolor: '#00254D', color: 'white' }}>
      <Container maxWidth="lg">
        <Typography variant="h4" component="h2" align="center" gutterBottom sx={{ mb: 4 }}>
          Renovación de Patentes de Alcoholes
        </Typography>

    

        {/* Sección de las 4 imágenes pequeñas */}
        <Grid container spacing={2} justifyContent="center">
          {images.map((image) => (
            <Grid item xs={12} sm={6} md={3} key={image.id}>
              <CardMedia 
                component="img"
                image={image.src}
                alt={image.alt}
                sx={{
                  width: '100%',
                 height: {
                    xs: 'auto', // ⬅️ En móviles y tabletas, la altura es automática
                    sm: 'auto',
                    md: 140   // ⬅️ En laptops y desktops, la altura es 300px
                  },
                  borderRadius: 1,
                }}
              />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default PatentesSection;