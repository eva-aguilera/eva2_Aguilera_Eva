import React, { useState } from 'react';
import { Box, Grid, CardMedia, Typography, Container, Dialog, DialogContent } from '@mui/material';
// 1. Importa las imágenes locales
import Info1 from '../assets/banner.jpg';
import Info2 from '../assets/bec3.jpg';
import Info3 from '../assets/Foto.jpg';
import Info4 from '../assets/bus-estudiantes.jpg'
import Info5 from '../assets/concurso.jpg'
import Info6 from '../assets/info.png'

const newsItems = [
  { id: 1, image: Info1 },
  { id: 2, image: Info2 },
  { id: 3, image: Info3 },
  { id: 4, image: Info4 },
  { id: 5, image: Info5 },
  { id: 6, image: Info6 },
];

const NewsSection = () => {
    // Estado para controlar el diálogo y la imagen seleccionada
  const [open, setOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  // Funciones para manejar el diálogo
  const handleClickOpen = (image) => {
    setSelectedImage(image);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedImage(null);
  };
  return (
    <Box sx={{ py: 6 }}>
      <Container maxWidth="lg">
        <Typography variant="h4" component="h2" align="center" gutterBottom>
          Informaciones
        </Typography>
        <Grid container spacing={4} justifyContent="center">
          {newsItems.map((news) => (
            <Grid 
              item 
              xs={12}      // En móviles, ocupa todo el ancho
              sm={6}       // En tabletas, ocupa la mitad
              md={4}       // En laptops, ocupa un tercio
              key={news.id}
            >
              <CardMedia
                component="img"
                image={news.image}
                alt={`Imagen de la noticia ${news.id}`}
                sx={{
                  width: '100%',
                  height:{
                    xs: 'auto',
                    sm: 'auto',
                    md: 300
                  },
                  borderRadius: '8px',
                  boxShadow: 3,
                  cursor: 'pointer', // Indica que se puede hacer clic
                  transition: 'transform 0.2s',
                  '&:hover': {
                    transform: 'scale(1.02)' // Efecto visual al pasar el mouse
                  }
                }}
                onClick={() => handleClickOpen(news.image)} // ⬅️ Evento de clic
              />
            </Grid>
          ))}
        </Grid>
      </Container>
      {/* El diálogo (modal) que se abrirá al hacer clic */}
      <Dialog open={open} onClose={handleClose} maxWidth="md">
        <DialogContent>
          <img
            src={selectedImage}
            alt="Imagen ampliada"
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default NewsSection;