import { Box, Grid, Typography, Link } from '@mui/material';

const Footer = () => {
  return (
    <Box sx={{ bgcolor: '#00254D', color: 'white', p: 4 }}>
      <Grid container spacing={4} justifyContent="center" textAlign="center">
        <Grid item xs={12} md={4}>
          <Typography variant="h6" gutterBottom>
            Municipalidad de Cholchol
          </Typography>
          <Typography variant="body2">
            Dirección: José Joaquín Pérez 449, Cholchol
          </Typography>
          <Typography variant="body2">
            Teléfono: (45) 2734200
          </Typography>
        </Grid>
        {/* Agrega más columnas para redes sociales y enlaces */}
      </Grid>
    </Box>
  );
};

export default Footer;