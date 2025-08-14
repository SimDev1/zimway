import React from 'react';
import {
  Box,
  Grid,
  Typography,
  Card,
  CardContent,
  Avatar,
} from '@mui/material';
import { motion } from 'framer-motion';
import { FaThumbtack } from "react-icons/fa";

const testimonialData = [
  {
    name: 'Chinedu Okafor',
    position: 'Real Estate Investor',
    image: '/portrait2.jfif',
    feedback:
      'Zimway transformed my property business. Their team is professional, innovative, and always delivers on time. I highly recommend them to anyone serious about growth.',
  },
  {
    name: 'Amaka Johnson',
    position: 'E-commerce Entrepreneur',
    image: '/portrait1.jfif',
    feedback:
      'From branding to development, Zimway handled everything perfectly. My online store is now faster, more secure, and more attractive to customers.',
  },
  {
    name: 'Amanda Oluchi',
    position: 'Educational Consultant',
    image: '/portrait3.jfif',
    feedback:
      'Zimway built our educational platform with incredible attention to detail. The user experience is top-notch, and our student engagement has doubled.',
  },
  {
    name: 'Fatima Ahmed',
    position: 'Tech Startup Founder',
    image: '/portrait4.jfif',
    feedback:
      'The Zimway team understood our vision and turned it into a beautiful, functional product. Their communication was excellent throughout the project.',
  },
];

const slideInVariant = {
  hidden: (i) => ({
    opacity: 0,
    x: i % 2 === 0 ? -80 : 80,
  }),
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.8,
      ease: 'easeOut',
    },
  }),
};

const Jobs = () => {
  return (
    <Box id="Jobs" sx={{ py: 8, px: 2, color: '#fff' }}>
      <Typography
        variant="h4"
        align="center"
        sx={{ fontWeight: 'bold', mb: 6 }}
      >
        What Our Clients Are Saying
      </Typography>

      <Grid container spacing={4} justifyContent="center">
        {testimonialData.map((testimonial, index) => (
          <Grid
            item
            xs={12}
            sm={6}
            md={6}
            key={index}
            sx={{ display: 'flex', justifyContent: 'center' }}
          >
            <motion.div
              variants={slideInVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.3 }}
              custom={index}
              whileHover={{
                scale: 1.05,
                boxShadow: '0 0 35px rgba(100, 180, 255, 0.9)',
              }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              style={{
                display: 'flex',
                justifyContent: 'center',
                width: '100%',
              }}
            >
              <Card
                sx={{
                  position: 'relative',
                  width: '100%',
                  maxWidth: { xs: 320, sm: 380, md: 420 },
                  minHeight: { xs: 340, sm: 360 },
                  mt: 3,
                  background: '#ffffff',
                  borderRadius: 3,
                  overflow: 'visible',
                  p: { xs: 2, sm: 3 },
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  transition: 'all 0.3s ease-in-out',
                  border: '3px solid #0044cc',
                  boxShadow: 'inset 0 0 15px rgba(0, 68, 204, 0.3)',
                  '&:before': {
                    content: '""',
                    position: 'absolute',
                    top: 8,
                    left: 8,
                    right: 8,
                    bottom: 8,
                    border: '2px dashed rgba(0, 102, 204, 0.5)',
                    pointerEvents: 'none',
                  },
                }}
              >
                {/* Pin */}
                <Box
                  sx={{
                    position: 'absolute',
                    top: -20,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    backgroundColor: '#0044cc',
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    border: '3px solid white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
                    zIndex: 2,
                  }}
                >
                  <FaThumbtack size={16} color="white" />
                </Box>

                <Avatar
                  src={testimonial.image}
                  alt={testimonial.name}
                  sx={{
                    width: { xs: 70, sm: 80 },
                    height: { xs: 70, sm: 80 },
                    mb: 2,
                    border: '3px solid gold',
                  }}
                />
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 'bold',
                    mb: 0.5,
                    color: '#0044cc',
                    fontSize: { xs: '1rem', sm: '1.25rem' },
                  }}
                >
                  {testimonial.name}
                </Typography>
                <Typography
                  variant="subtitle2"
                  sx={{
                    color: '#0066cc',
                    mb: 2,
                    fontWeight: 'bold',
                    fontSize: { xs: '0.8rem', sm: '0.9rem' },
                  }}
                >
                  {testimonial.position}
                </Typography>
                <CardContent sx={{ p: 0, pt: 2, width: '100%' }}>
                  <Box
                    sx={{
                      border: '4px solid #0044cc',
                      borderRadius: 2,
                      padding: { xs: 1.5, sm: 2 },
                      backgroundColor: '#f9fbff',
                    }}
                  >
                    <Typography
                      variant="body2"
                      sx={{
                        color: '#0044cc',
                        fontWeight: 'bold',
                        lineHeight: 1.5,
                        fontSize: { xs: '0.8rem', sm: '0.9rem' },
                      }}
                    >
                      "{testimonial.feedback}"
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Jobs;
