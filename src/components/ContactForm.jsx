import React, { useState } from 'react';
import { Box, TextField, Button, Typography, Container } from '@mui/material';

const ContactForm = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});

  const validate = () => {
    let tempErrors = {};
    if (!formData.name) tempErrors.name = 'El nombre es obligatorio.';
    if (!formData.email) tempErrors.email = 'El correo electrónico es obligatorio.';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) tempErrors.email = 'El correo no es válido.';
    if (!formData.message) tempErrors.message = 'El mensaje es obligatorio.';
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert('¡Mensaje enviado correctamente!');
      setFormData({ name: '', email: '', message: '' }); // Limpia el formulario
      setErrors({});
      // Aquí puedes agregar la lógica para enviar el formulario a una API
    }
  };

  return (
    <Box sx={{ py: 6, bgcolor: '#f5f5f5' }}>
      <Container maxWidth="sm">
        <Typography variant="h4" component="h2" align="center" gutterBottom>
          Contáctanos
        </Typography>
        <Typography variant="body1" align="center" color="text.secondary" sx={{ mb: 4 }}>
          Envíanos tus consultas, sugerencias o comentarios.
        </Typography>
        <Box component="form" onSubmit={handleSubmit} noValidate>
          <TextField
            fullWidth
            label="Nombre Completo"
            name="name"
            margin="normal"
            value={formData.name}
            onChange={handleChange}
            error={!!errors.name}
            helperText={errors.name}
          />
          <TextField
            fullWidth
            label="Correo Electrónico"
            name="email"
            type="email"
            margin="normal"
            value={formData.email}
            onChange={handleChange}
            error={!!errors.email}
            helperText={errors.email}
          />
          <TextField
            fullWidth
            label="Mensaje"
            name="message"
            multiline
            rows={4}
            margin="normal"
            value={formData.message}
            onChange={handleChange}
            error={!!errors.message}
            helperText={errors.message}
          />
          <Button type="submit" variant="contained" color="primary" fullWidth sx={{ mt: 3, bgcolor: '#00254D' }}>
            Enviar Mensaje
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default ContactForm;