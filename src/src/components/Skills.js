import React from 'react';
import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';

const Skills = () => {
  const images = [
    '/office1.jfif',
    '/office2.jfif',
    '/office3.jfif',
    '/office4.jfif',
    '/office5.jfif',
    '/office6.jfif',
  ];

  return (
    <Box
      id="Skills"
      sx={{
        py: 10,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Heading Above Slider */}
      <Typography
        variant="h3"
        sx={{
          textAlign: 'center',
          color: '#FFD700',
          fontWeight: 'bold',
          mb: 4,
          textShadow:
            '0 0 15px rgba(255, 215, 0, 0.8), 0 0 30px rgba(255, 215, 0, 0.6)',
        }}
      >
        Top Notch Offices
      </Typography>

      {/* Slider Container */}
      <Box
        sx={{
          maxWidth: '1200px',
          height: '350px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
          whiteSpace: 'nowrap',
          border: '2px solid rgba(255, 255, 255, 0.6)',
          borderRadius: '25px',
          boxShadow:
            '0 0 20px rgba(255, 255, 255, 0.6), 0 0 40px rgba(255, 255, 255, 0.4)',
          backdropFilter: 'blur(5px)',
        }}
      >
        <motion.div
          style={{ display: 'inline-flex', alignItems: 'center' }}
          animate={{ x: ['0%', '-100%'] }}
          transition={{
            repeat: Infinity,
            duration: 120, // much slower scroll
            ease: 'linear',
          }}
        >
          {/* First set of images */}
          {images.map((src, index) => (
            <motion.img
              key={`img-${index}`}
              src={src}
              alt={`slide-${index}`}
              style={{
                width: '400px',
                height: '250px',
                objectFit: 'cover',
                borderRadius: '20px',
                boxShadow: '0 0 20px rgba(255, 215, 0, 0.4)',
                marginRight: '2rem',
              }}
              whileHover={{
                scale: 1.05,
                boxShadow: '0 0 30px rgba(255, 215, 0, 0.7)',
              }}
              transition={{ duration: 0.3 }}
            />
          ))}

          {/* BIGGER spacing before text */}
          <Box sx={{ width: '600px' }} />

          {/* Text slide */}
          <Box
            sx={{
              width: '900px',
              height: '250px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: '8rem',
            }}
          >
            <Typography
              sx={{
                fontSize: '5.5rem',
                fontWeight: 'bold',
                color: '#FFD700',
                textShadow:
                  '0 0 20px rgba(255, 215, 0, 0.9), 0 0 40px rgba(255, 215, 0, 0.7)',
                whiteSpace: 'nowrap',
                textAlign: 'center',
              }}
            >
              ZIMWAY INTEGRATED & INVESTMENT LIMITED
            </Typography>
          </Box>

          {/* BIG gap after text */}
          <Box sx={{ width: '600px' }} />

          {/* Repeat images for infinite scroll */}
          {images.map((src, index) => (
            <motion.img
              key={`repeat-img-${index}`}
              src={src}
              alt={`slide-${index}`}
              style={{
                width: '400px',
                height: '250px',
                objectFit: 'cover',
                borderRadius: '20px',
                boxShadow: '0 0 20px rgba(255, 215, 0, 0.4)',
                marginRight: '2rem',
              }}
              whileHover={{
                scale: 1.05,
                boxShadow: '0 0 30px rgba(255, 215, 0, 0.7)',
              }}
              transition={{ duration: 0.3 }}
            />
          ))}
        </motion.div>
      </Box>
    </Box>
  );
};

export default Skills;
