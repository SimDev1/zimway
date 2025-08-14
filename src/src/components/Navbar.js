import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Drawer,
  List,
  Box,
  useMediaQuery,
  useTheme,
  Divider,
  Slide,
  IconButton,
  MenuItem,
  Popper,
  Paper,
  ClickAwayListener,
  Grow,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline'; // ✅ Added conversation icon
import { Link as RouterLink, useLocation } from 'react-router-dom';
import { Link as ScrollLink, animateScroll as scroll } from 'react-scroll';

const navItems = [
  {
    label: 'About Us',
    href: 'Hero',
    submenu: [
      { label: 'This is ZIMWAY', href: 'Hero' },
      { label: 'Our Offices', href: 'Skills' },
      { label: 'Our Clients', href: 'Jobs' },
      { label: 'Our History', href: '/history' },
      { label: 'Meet the Team', href: '/team' },
    ],
  },
  {
    label: 'Our Services',
    href: 'Projects',
    submenu: [
      { label: 'Investment', href: 'projects' },
      { label: 'Advisory', href: 'projects' },
      { label: 'Partnership', href: 'projects' },
      { label: 'Savings', href: '/savings' },
    ],
  },
  { label: 'Meet the MD', href: '/meet-ceo' },
  { label: 'Investment Plans', href: '/Investment-Plans' },
  { label: `Let's Talk`, href: 'Contact' },
];

function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [anchorEl, setAnchorEl] = useState(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const location = useLocation();

  const toggleDrawer = () => setDrawerOpen(!drawerOpen);

  const handleMenuOpen = (event, label) => {
    setAnchorEl(event.currentTarget);
    setOpenMenu(label);
  };

  const handleMenuClose = () => {
    setOpenMenu(null);
    setAnchorEl(null);
  };

  const handleScrollOrNavigate = (href) => {
    if (href.startsWith('/')) {
      window.location.href = href;
    } else {
      if (location.pathname !== '/') {
        window.location.href = `/#${href}`;
      } else {
        const el = document.getElementById(href);
        if (el) {
          scroll.scrollTo(el.offsetTop - 70, {
            duration: 800,
            smooth: 'easeInOutQuart',
          });
        }
      }
    }
  };

  const renderDesktopMenu = () => (
    <Box sx={{ display: 'flex', alignItems: 'center' }}>
      {navItems.map((item) => (
        <Box key={item.label} sx={{ position: 'relative', ml: 3, display: 'flex', alignItems: 'center' }}>
          {item.submenu ? (
            <>
              <Typography
                onMouseEnter={(e) => handleMenuOpen(e, item.label)}
                sx={{
                  fontSize: '1rem',
                  fontWeight: 600,
                  color: '#fff',
                  cursor: 'pointer',
                  textDecoration: 'none',
                  '&:hover': { color: 'gold' },
                }}
              >
                {item.label}
              </Typography>

              <Popper
                open={openMenu === item.label}
                anchorEl={anchorEl}
                placement="bottom-start"
                transition
                disablePortal={false}
                style={{ zIndex: 1300 }}
              >
                {({ TransitionProps }) => (
                  <Grow {...TransitionProps}>
                    <Paper
                      sx={{
                        mt: 1,
                        bgcolor: '#111',
                        minWidth: 180,
                        boxShadow: '0 0 10px rgba(0,0,0,0.5)',
                      }}
                    >
                      <ClickAwayListener onClickAway={handleMenuClose}>
                        <List>
                          {item.submenu.map((sub) =>
                            sub.href.startsWith('/') ? (
                              <MenuItem
                                key={sub.label}
                                component={RouterLink}
                                to={sub.href}
                                onClick={handleMenuClose}
                                sx={{
                                  color: '#fff',
                                  textDecoration: 'none',
                                  '&:hover': { backgroundColor: 'gold', color: '#000' },
                                }}
                              >
                                {sub.label}
                              </MenuItem>
                            ) : (
                              <MenuItem
                                key={sub.label}
                                onClick={() => {
                                  handleScrollOrNavigate(sub.href);
                                  handleMenuClose();
                                }}
                                sx={{
                                  color: '#fff',
                                  '&:hover': { backgroundColor: 'gold', color: '#000' },
                                }}
                              >
                                {sub.label}
                              </MenuItem>
                            )
                          )}
                        </List>
                      </ClickAwayListener>
                    </Paper>
                  </Grow>
                )}
              </Popper>
            </>
          ) : item.href.startsWith('/') ? (
            <Typography
              component={RouterLink}
              to={item.href}
              sx={{
                fontSize: '1rem',
                fontWeight: 600,
                color: '#fff',
                cursor: 'pointer',
                textDecoration: 'none',
                '&:hover': { color: 'gold' },
              }}
            >
              {item.label}
            </Typography>
          ) : (
            <ScrollLink
              to={item.href}
              smooth
              duration={800}
              offset={-70}
              style={{
                fontSize: '1rem',
                fontWeight: 600,
                color: '#fff',
                cursor: 'pointer',
                textDecoration: 'none',
                transition: 'color 0.3s ease',
                display: 'flex',
                alignItems: 'center',
              }}
              onMouseEnter={(e) => (e.target.style.color = 'gold')}
              onMouseLeave={(e) => (e.target.style.color = '#fff')}
            >
              {item.label}
              {item.label === `Let's Talk` && (
                <ChatBubbleOutlineIcon
                  sx={{
                    ml: 1,
                    borderRadius: '50%',
                    color: '#fff',
                    fontSize: '2.5rem',
                    padding: '4px',
                  }}
                />
              )}
            </ScrollLink>
          )}
        </Box>
      ))}
    </Box>
  );

  const renderDrawerMenu = () => (
    <Box
      sx={{
        width: 300,
        bgcolor: '#003366', // ✅ Blue shade for sidebar background
        height: '100vh', // ✅ Full height to remove bottom white space
        color: '#fff',
        py: 3,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between', // Keeps content structured
      }}
      onClick={toggleDrawer}
    >
      {/* Top section with logo */}
      <Box display="flex" flexDirection="column" alignItems="center" mb={2}>
        <Box
          component={RouterLink}
          to="/"
          sx={{
            textDecoration: 'none',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            transition: 'all 0.3s ease',
            '&:hover': {
              transform: 'scale(1.05)',
              boxShadow: '0 0 15px gold',
            },
          }}
        >
          <Box
            component="img"
            src="/zimwaylogo.jpg"
            alt="Zimway Logo"
            sx={{
              width: 60,
              height: 60,
              borderRadius: '50%',
              mb: 1,
              border: '2px solid gold',
              transition: 'all 0.3s ease',
            }}
          />
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              background: 'linear-gradient(90deg, white, gold)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textAlign: 'center',
              transition: 'all 0.3s ease',
            }}
          >
            ZIMWAY
          </Typography>
        </Box>
        <Typography variant="body2" sx={{ color: '#ffcc66', fontWeight: 500, fontSize: '0.85rem' }}>
          Integrated & Investment Limited
        </Typography>
      </Box>

      <Divider sx={{ borderColor: '#004080', mb: 2 }} />

      {/* Navigation items */}
      <List>
        {navItems.map((item) => (
          <Box key={item.label}>
            {item.submenu
              ? item.submenu.map((sub) =>
                  sub.href.startsWith('/') ? (
                    <MenuItem key={sub.label} component={RouterLink} to={sub.href} sx={{ textDecoration: 'none', color: '#fff' }}>
                      {sub.label}
                    </MenuItem>
                  ) : (
                    <MenuItem key={sub.label} onClick={() => handleScrollOrNavigate(sub.href)} sx={{ color: '#fff' }}>
                      {sub.label}
                    </MenuItem>
                  )
                )
              : item.href.startsWith('/') ? (
                  <MenuItem key={item.label} component={RouterLink} to={item.href} sx={{ textDecoration: 'none', color: '#fff' }}>
                    {item.label}
                  </MenuItem>
                ) : (
                  <MenuItem key={item.label} onClick={() => handleScrollOrNavigate(item.href)} sx={{ color: '#fff' }}>
                    {item.label}
                  </MenuItem>
                )}
          </Box>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      <Slide in direction="down">
        <AppBar position="fixed" elevation={2} sx={{ bgcolor: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)' }}>
          <Toolbar sx={{ px: { xs: 2, sm: 4 }, display: 'flex', alignItems: 'center' }}>
            {/* Logo */}
            <Box
              component={RouterLink}
              to="/"
              sx={{
                display: 'flex',
                alignItems: 'center',
                textDecoration: 'none',
                transition: 'all 0.3s ease',
                '&:hover': { transform: 'scale(1.05)', boxShadow: '0 0 15px gold' },
              }}
            >
              <Box
                component="img"
                src="/zimwaylogo.jpg"
                alt="Logo"
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  mr: 1,
                  border: '2px solid gold',
                  transition: 'all 0.3s ease',
                }}
              />
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 700,
                  fontSize: '1.2rem',
                  background: 'linear-gradient(90deg, white, gold)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  mr: 1,
                  transition: 'all 0.3s ease',
                }}
              >
                ZIMWAY
              </Typography>
              <Typography variant="body2" sx={{ color: '#ffcc66', fontWeight: 500 }}>
                Integrated & Investment Limited
              </Typography>
            </Box>

            <Box sx={{ flexGrow: 1 }} />
            {isMobile ? (
              <IconButton onClick={toggleDrawer} sx={{ color: 'gold' }}>
                <MenuIcon />
              </IconButton>
            ) : (
              renderDesktopMenu()
            )}
          </Toolbar>
        </AppBar>
      </Slide>

      <Drawer anchor="left" open={drawerOpen} onClose={toggleDrawer}>
        {renderDrawerMenu()}
      </Drawer>
    </>
  );
}

export default Navbar;
