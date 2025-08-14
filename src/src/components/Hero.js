import React from 'react';
import {
  Box,
  Typography,
  Button,
  Stack,
  useMediaQuery,
  Card,
} from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import TelegramIcon from '@mui/icons-material/Telegram';
import { useTheme } from '@mui/material/styles';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';

function Hero() {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'));

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const fadeInRight = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8 } },
  };

  const fadeInLeft = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8 } },
  };

  const pulseAnimation = {
    scale: [1, 1.15, 1],
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  };

  const tickerAnimation = {
    animate: {
      x: ['100%', '-100%'],
      opacity: [0, 1, 1, 0],
    },
    transition: {
      duration: 15,
      repeat: Infinity,
      ease: 'linear',
    },
  };

  return (
    <Box
      id="Hero"
      sx={{
        width: '100%',
        minHeight: '100vh',
        overflow: 'hidden',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        color: 'white',
        px: { xs: 2, sm: 4 },
        py: { xs: 6, sm: 10 },
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        alignItems: 'center',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      {/* Left Section */}
      <motion.div
        variants={fadeInLeft}
        initial="hidden"
        animate="visible"
        style={{
          flex: 1,
          marginBottom: isSmallScreen ? '2rem' : 0,
          width: '100%',
        }}
      >
        {/* Title */}
        <motion.div variants={fadeInUp}>
          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              fontSize: { xs: '1.8rem', sm: '2.5rem', md: '3.5rem' },
              mb: 2,
              lineHeight: 1.3,
              textAlign: { xs: 'center', md: 'left' },
              background: 'linear-gradient(to right, white 70%, gold 30%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              wordBreak: 'break-word',
            }}
          >
            Zimway Integrated & Investment Limited
          </Typography>
        </motion.div>

        {/* Subtitle */}
        <motion.div variants={fadeInUp}>
          <Typography
            variant="subtitle1"
            sx={{
              opacity: 0.85,
              mb: 2,
              fontWeight: 500,
              textAlign: { xs: 'center', md: 'left' },
            }}
          >
            <strong>Building Wealth • Securing Futures • Driving Growth</strong>
          </Typography>
        </motion.div>

        {/* Stats Ticker */}
        <Card
          sx={{
            background: 'rgba(0, 0, 50, 0.6)',
            border: '1px solid rgba(0, 191, 255, 0.7)',
            boxShadow:
              '0 0 15px rgba(0,191,255,0.7), 0 0 30px rgba(0,191,255,0.5)',
            borderRadius: '15px',
            p: 2,
            mb: 4,
            overflow: 'hidden',
            width: '100%',
            maxWidth: { xs: '100%', md: '500px' },
            mx: 'auto',
          }}
        >
          <Box sx={{ overflow: 'hidden', height: '4rem' }}>
            <motion.div
              animate={tickerAnimation.animate}
              transition={tickerAnimation.transition}
              style={{
                display: 'flex',
                gap: '3rem',
                alignItems: 'center',
                whiteSpace: 'nowrap',
              }}
            >
              {[
                { label: 'Years in Business', value: 4, suffix: '+' },
                { label: 'Satisfied Clients', value: 5000, suffix: '+' },
                { label: 'Active Projects', value: 12, suffix: '' },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.2 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                  style={{ textAlign: 'center', cursor: 'pointer' }}
                >
                  <Typography
                    variant="h4"
                    sx={{
                      color: 'deepskyblue',
                      fontWeight: 'bold',
                      textShadow: '0 0 10px deepskyblue, 0 0 20px deepskyblue',
                      fontSize: { xs: '1.5rem', sm: '2rem' },
                    }}
                  >
                    <CountUp
                      end={stat.value}
                      suffix={stat.suffix}
                      duration={2.5}
                      enableScrollSpy
                    />
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: '#fff', fontWeight: 'bold', fontSize: '0.9rem' }}
                  >
                    {stat.label}
                  </Typography>
                </motion.div>
              ))}
            </motion.div>
          </Box>
        </Card>

        {/* Description */}
        <motion.div variants={fadeInUp}>
          <Typography
            sx={{
              maxWidth: { xs: '100%', md: 500 },
              opacity: 0.95,
              textAlign: { xs: 'center', md: 'left' },
              fontSize: { xs: '0.95rem', sm: '1rem' },
            }}
          >
            We specialize in <strong>high-yield investments</strong>, asset
            management, and strategic business partnerships. Our mission is to
            deliver sustainable returns while ensuring financial security for
            our clients.
          </Typography>
        </motion.div>

        {/* Contact Buttons */}
        <motion.div variants={fadeInUp}>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
            sx={{ mt: 4, justifyContent: { xs: 'center', md: 'flex-start' } }}
          >
            <Button
              variant="outlined"
              startIcon={<WhatsAppIcon />}
              href="https://wa.me/2349136325538"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                borderColor: 'gold',
                color: 'gold',
                '&:hover': {
                  backgroundColor: '#ffd70020',
                  transform: 'scale(1.05)',
                },
                transition: '0.3s',
                width: { xs: '100%', sm: 'auto' },
              }}
            >
              Contact on WhatsApp
            </Button>

            <Button
              variant="outlined"
              startIcon={<TelegramIcon />}
              href="https://t.me/+2349136325538"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                borderColor: 'gold',
                color: 'gold',
                '&:hover': {
                  backgroundColor: '#ffd70020',
                  transform: 'scale(1.05)',
                },
                transition: '0.3s',
                width: { xs: '100%', sm: 'auto' },
              }}
            >
              Contact on Telegram
            </Button>
          </Stack>
        </motion.div>
      </motion.div>

      {/* Right Section */}
      <motion.div
        variants={fadeInRight}
        initial="hidden"
        animate="visible"
        style={{
          flex: 1,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          width: '100%',
        }}
      >
        <Box
          sx={{
            background: 'rgba(0, 0, 0, 0.6)',
            backdropFilter: 'blur(10px)',
            borderRadius: '20px',
            padding: { xs: 3, sm: 4 },
            boxShadow: '0 0 40px rgba(255, 215, 0, 0.3)',
            maxWidth: 450,
            width: '100%',
            textAlign: 'center',
            border: '1px solid rgba(255, 215, 0, 0.4)',
          }}
        >
          <Typography
            variant="h5"
            sx={{
              fontWeight: 'bold',
              mb: 3,
              background: 'linear-gradient(to right, gold, #ffdd55)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Company Highlights
          </Typography>

          {/* Achievements */}
          <Box sx={{ textAlign: 'left' }}>
            <Typography
              variant="body1"
              sx={{
                fontWeight: 'bold',
                mb: 1,
                color: 'gold',
              }}
            >
              Key Achievements
            </Typography>
            <Stack spacing={1}>
              {[
                'Expanded into 2 branches',
                'Secured N50M in assets under management',
                'Partnered with 10+ global companies',
                'Awarded “Top Emerging Investment Firm” 2024',
              ].map((text, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    type: 'spring',
                    stiffness: 200,
                    delay: i * 0.2,
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                  }}
                >
                  <motion.div
                    animate={pulseAnimation}
                    style={{
                      background: 'linear-gradient(135deg, gold,rgb(252, 231, 48))',
                      borderRadius: '6px',
                      padding: '0.2rem 0.4rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 'bold',
                      color: 'white',
                      fontSize: '1rem',
                      minWidth: '1.5rem',
                      boxShadow: '0 0 10px limegreen, 0 0 20px limegreen',
                    }}
                  >
                    ✅
                  </motion.div>
                  <Typography sx={{ color: '#fff', fontSize: { xs: '0.9rem', sm: '1rem' } }}>
                    {text}
                  </Typography>
                </motion.div>
              ))}
            </Stack>
          </Box>
        </Box>
      </motion.div>
    </Box>
  );
}

export default Hero;
