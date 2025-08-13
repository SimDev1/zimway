import React, { useState, useEffect } from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  Snackbar,
  Alert,
} from '@mui/material';
import emailjs from '@emailjs/browser';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Contact = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [snack, setSnack] = useState({ open: false, message: '', severity: 'success' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCloseSnack = () => setSnack({ ...snack, open: false });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const serviceID = 'service_3gby3y1';
    const templateID = 'template_yhinu7h';
    const publicKey = 'zsIITmCvdl0EaXru_';

    const emailParams = {
      from_name: formData.name,
      from_email: formData.email,
      message: formData.message,
    };

    try {
      await emailjs.send(serviceID, templateID, emailParams, publicKey);
      await fetch('https://formspree.io/f/manjlvgz', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(e.target),
      });

      setSnack({ open: true, message: 'Message sent successfully 🎉', severity: 'success' });
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Error sending message:', error);
      setSnack({ open: true, message: 'Failed to send message ❌', severity: 'error' });
    }
  };

  return (
    <Box
      id="Contact"
      sx={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        px: 2,
      }}
    >
      <Paper
        elevation={4}
        data-aos="zoom-in"
        component="form"
        onSubmit={handleSubmit}
        sx={{
          p: { xs: 4, sm: 6 },
          width: '100%',
          maxWidth: 600,
          borderRadius: 3,
          backgroundColor: 'white', // form background changed to white
          border: '2px solid #0044cc',
        }}
      >
        <Typography
          variant="h5"
          align="center"
          fontWeight="bold"
          gutterBottom
          sx={{ color: '#0044cc' }}
        >
          Talk to Me <span role="img" aria-label="smile">😊</span>
        </Typography>

        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2, mt: 3 }}>
          <TextField
            fullWidth
            name="name"
            label="Name"
            variant="outlined"
            value={formData.name}
            onChange={handleChange}
            required
            InputProps={{
              sx: {
                backgroundColor: '#f0f6ff',
                color: '#0044cc',
                borderRadius: 1,
                border: '1px solid #0044cc',
              },
            }}
            InputLabelProps={{ style: { color: '#0044cc' } }}
          />

          <TextField
            fullWidth
            name="email"
            label="Email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
            variant="outlined"
            InputProps={{
              sx: {
                backgroundColor: '#f0f6ff',
                color: '#0044cc',
                borderRadius: 1,
                border: '1px solid #0044cc',
              },
            }}
            InputLabelProps={{ style: { color: '#0044cc' } }}
          />
        </Box>

        <TextField
          fullWidth
          name="message"
          label="Project Details"
          variant="outlined"
          multiline
          rows={6}
          value={formData.message}
          onChange={handleChange}
          required
          sx={{ mt: 3 }}
          InputProps={{
            sx: {
              backgroundColor: '#f0f6ff',
              color: '#0044cc',
              borderRadius: 1,
              border: '1px solid #0044cc',
            },
          }}
          InputLabelProps={{ style: { color: '#0044cc' } }}
        />

        <Button
          fullWidth
          type="submit"
          variant="contained"
          sx={{
            mt: 3,
            py: 2,
            fontSize: '1rem',
            fontWeight: 'bold',
            background: 'linear-gradient(to right, #0044cc, #007aff)',
            color: 'white',
            '&:hover': {
              background: 'linear-gradient(to right, #007aff, #0044cc)',
            },
          }}
        >
          Send Message
        </Button>

        <Box mt={2} textAlign="center">
          <Typography sx={{ color: '#0044cc', fontSize: '0.9rem' }}>
            Or chat via <a href="https://wa.me/2349136325538" target="_blank" rel="noreferrer" style={{ color: '#007aff' }}>WhatsApp</a>
          </Typography>
        </Box>
      </Paper>

      <Snackbar
        open={snack.open}
        autoHideDuration={4000}
        onClose={handleCloseSnack}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity={snack.severity} onClose={handleCloseSnack} variant="filled" sx={{ width: '100%' }}>
          {snack.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Contact;
