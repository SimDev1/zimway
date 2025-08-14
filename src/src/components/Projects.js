// Projects.js
import React from 'react';
import {
  Box,
  Card,
  Typography,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import { motion } from 'framer-motion';
import {
  FaChartLine,
  FaCoins,
  FaChalkboardTeacher,
  FaHandshake,
  FaPiggyBank,
} from 'react-icons/fa';

const Projects = () => {
  const cards = [
    {
      title: 'Investment Services',
      items: [
        { text: 'Financial Investments', icon: <FaChartLine size={22} color="#0044cc" /> },
        { text: 'Business Investments', icon: <FaCoins size={22} color="#0044cc" /> },
      ],
      borderColor: '#0044cc',
    },
    {
      title: 'Advisory & Research',
      items: [
        {
          text: 'Business Research & Counselling',
          icon: <FaChalkboardTeacher size={22} color="#0044cc" />,
        },
      ],
      borderColor: '#0044cc',
    },
    {
      title: 'Partnerships & Savings',
      items: [
        { text: 'Business Partnership', icon: <FaHandshake size={22} color="#0044cc" /> },
        { text: 'Daily Savings', icon: <FaPiggyBank size={22} color="#0044cc" /> },
      ],
      borderColor: '#0044cc',
    },
  ];

  const cardMotion = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.3 },
    transitionBase: (i = 0) => ({ duration: 0.8, delay: i * 0.18 }),
  };

  return (
    <Box id="projects" sx={{ py: 8, px: 0, width: '100vw', boxSizing: 'border-box' }}>
      {/* Heading centered */}
      <Typography
        variant="h4"
        sx={{
          fontWeight: 'bold',
          color: 'white',
          textAlign: 'center',
          mb: 6,
          px: 2,
        }}
      >
        Our Services
      </Typography>

      <Box
        sx={{
          // container that visually spans full screen
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          boxSizing: 'border-box',
        }}
      >
        <Box
          sx={{
            // Constrain maximum so very large screens remain centered and readable
            width: '100%',
            maxWidth: 1600,
            px: { xs: 2, md: 3 },
          }}
        >
          {/* Top row: two wide cards side-by-side */}
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              gap: 4,
              mb: 6,
              alignItems: 'stretch',
            }}
          >
            {cards.slice(0, 2).map((card, i) => (
              <motion.div
                key={i}
                initial={cardMotion.initial}
                whileInView={cardMotion.whileInView}
                viewport={cardMotion.viewport}
                transition={cardMotion.transitionBase(i)}
                whileHover={{ scale: 1.02, boxShadow: '0 10px 40px rgba(0, 68, 204, 0.18)' }}
                style={{
                  width: '100%',
                }}
              >
                <Card
                  elevation={4}
                  sx={{
                    width: { xs: '100%', md: 'calc(50vw - 40px)' }, // wide: ~50% of viewport minus gap
                    maxWidth: 'none',
                    minHeight: 300,
                    backgroundColor: '#fff',
                    border: `4px solid ${card.borderColor}`,
                    borderRadius: 3,
                    p: { xs: 3, md: 5 },
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    boxSizing: 'border-box',
                  }}
                >
                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 800,
                      color: '#0044cc',
                      textAlign: 'center',
                      mb: 2,
                      fontSize: { xs: '1.25rem', md: '1.6rem' },
                    }}
                  >
                    {card.title}
                  </Typography>

                  <Divider sx={{ borderColor: card.borderColor, mb: 2 }} />

                  <List>
                    {card.items.map((item, idx) => (
                      <ListItem key={idx} sx={{ py: 1.25 }}>
                        <ListItemIcon sx={{ minWidth: 42 }}>{item.icon}</ListItemIcon>
                        <ListItemText
                          primary={item.text}
                          primaryTypographyProps={{
                            color: '#0044cc',
                            fontWeight: 700,
                            fontSize: { xs: '0.98rem', md: '1.05rem' },
                          }}
                        />
                      </ListItem>
                    ))}
                  </List>
                </Card>
              </motion.div>
            ))}
          </Box>

          {/* Bottom row: single card full-width */}
          <Box sx={{ display: 'flex', justifyContent: 'center' }}>
            <motion.div
              initial={cardMotion.initial}
              whileInView={cardMotion.whileInView}
              viewport={cardMotion.viewport}
              transition={cardMotion.transitionBase(2)}
              whileHover={{ scale: 1.02, boxShadow: '0 10px 40px rgba(0, 68, 204, 0.18)' }}
              style={{ width: '100%' }}
            >
              <Card
                elevation={4}
                sx={{
                  width: { xs: '100%', md: '98vw' }, // large full-bleed feel on desktop
                  maxWidth: 1000,
                  minHeight: 320,
                  mx: 'auto',
                  backgroundColor: '#fff',
                  border: `4px solid ${cards[2].borderColor}`,
                  borderRadius: 3,
                  p: { xs: 3, md: 6 },
                  boxSizing: 'border-box',
                }}
              >
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 800,
                    color: '#0044cc',
                    textAlign: 'center',
                    mb: 2,
                    fontSize: { xs: '1.2rem', md: '1.6rem' },
                  }}
                >
                  {cards[2].title}
                </Typography>

                <Divider sx={{ borderColor: cards[2].borderColor, mb: 2 }} />

                <List>
                  {cards[2].items.map((item, idx) => (
                    <ListItem key={idx} sx={{ py: 1.25 }}>
                      <ListItemIcon sx={{ minWidth: 42 }}>{item.icon}</ListItemIcon>
                      <ListItemText
                        primary={item.text}
                        primaryTypographyProps={{
                          color: '#0044cc',
                          fontWeight: 700,
                          fontSize: { xs: '0.98rem', md: '1.05rem' },
                        }}
                      />
                    </ListItem>
                  ))}
                </List>
              </Card>
            </motion.div>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Projects;
