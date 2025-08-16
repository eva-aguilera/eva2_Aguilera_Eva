import { Box, Grid, Card, CardContent, Typography, Link } from '@mui/material';

const services = [
  { name: 'Permiso de Circulación', link: '/services/permiso', icon: '🚗' },
  { name: 'Oficina de Partes', link: '/services/partes', icon: '📄' },
  { name: 'Trámites en Línea', link: '/services/tramites', icon: '💻' },
];

const ServicesGrid = () => {
  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" component="h2" align="center" gutterBottom>
        Servicios Destacados
      </Typography>
      <Grid container spacing={4} justifyContent="center">
        {services.map((service, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card sx={{ textAlign: 'center', p: 2 }}>
              <Typography variant="h3" sx={{ mb: 2 }}>{service.icon}</Typography>
              <Typography variant="h6">{service.name}</Typography>
              <Link href={service.link} sx={{ mt: 2 }}>
                Ir a servicio
              </Link>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default ServicesGrid;