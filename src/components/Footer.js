import React from 'react';
import {
  Box,
  Grid,
  Typography,
  IconButton,
  Divider,
  Stack,
} from '@mui/material';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';
import XIcon from '@mui/icons-material/Close'; // Using Close icon as placeholder for X
import { motion } from 'framer-motion';

const socialIcons = [
  {
    icon: <LinkedInIcon />,
    href: 'https://www.linkedin.com/company/zimway-integrated-and-investment-limited',
    delay: 0,
  },
  {
    icon: <FacebookIcon />,
    href: 'https://www.facebook.com/ZimwayIntegratedandInvestmentLimited',
    delay: 0.1,
  },
  {
    icon: <InstagramIcon />,
    href: 'https://instagram.com/zimway_ltd',
    delay: 0.2,
  },
  {
    icon: <XIcon />,
    href: 'https://x.com/zimway_ltd',
    delay: 0.3,
  },
];

const Footer = () => {
  return (
    <Box sx={{ backgroundColor: '#000', color: '#ccc', px: 6, pt: 8 }}>
      <Grid container spacing={6} justifyContent="space-between">
        
        {/* Logo & Description */}
        <Grid item xs={12} md={4}>
          <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#00bfff' }}>
            ZIMWAY INTEGRATED & INVESTMENT LIMITED<sup>®</sup>
          </Typography>
          <Typography variant="body2" sx={{ mt: 2 }}>
            Delivering top-notch Investments solutions with a focus on innovation,
            reliability, and customer satisfaction across Nigeria and beyond.
          </Typography>
        </Grid>

        {/* Operations */}
        <Grid item xs={6} md={2}>
          <Typography variant="subtitle1" sx={{ fontWeight: 'bold', color: '#fff', mb: 2 }}>
            Operations
          </Typography>
          <Typography variant="body2">Investment Services</Typography>
          <Typography variant="body2">Advisory & Research</Typography>
          <Typography variant="body2">Partnership & Savings</Typography>
        </Grid>

        {/* Social Icons with Animation */}
        <Grid item xs={6} md={2}>
          <Typography variant="subtitle1" sx={{ fontWeight: 'bold', color: '#fff', mb: 2 }}>
            Connect
          </Typography>
          <Stack direction="row" spacing={1}>
            {socialIcons.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: item.delay, duration: 0.5 }}
                whileHover={{ scale: 1.2 }}
              >
                <IconButton
                  component="a"
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{ backgroundColor: '#111', color: '#fff' }}
                >
                  {item.icon}
                </IconButton>
              </motion.div>
            ))}
          </Stack>
        </Grid>

        {/* Location */}
        <Grid item xs={12} md={3}>
          <Typography variant="subtitle1" sx={{ fontWeight: 'bold', color: '#fff', mb: 2 }}>
            Location
          </Typography>
          <Typography variant="body2">Awka, Nigeria</Typography>
          <Typography variant="body2">Onitsha, Nigeria</Typography>
        </Grid>
      </Grid>

      <Divider sx={{ backgroundColor: '#111', my: 4 }} />

      {/* Bottom Bar */}
      <Box sx={{ textAlign: 'center', pb: 3 }}>
        <Typography variant="body2" color="#aaa">
          © 2025 ZIMWAY INTEGRATED & INVESTMENT LIMITED<sup>®</sup>. All rights reserved.
        </Typography>
        <Typography variant="caption" color="#666">
          RC | 7670445
        </Typography>
      </Box>
    </Box>
  );
};

export default Footer;
