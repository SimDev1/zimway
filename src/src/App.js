import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Box } from "@mui/material";

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Jobs from './components/Jobs';
import Preloader from './components/Preloader';
import MeetCEO from './components/MeetCEO'; // NEW PAGE

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Preloader />;

  return (
    <Router>
      <Box
        sx={{
          backgroundImage: `url(${process.env.PUBLIC_URL}/3d-vertical-background-with-abstract-style.jpg)`,
          backgroundSize: "cover",
          backgroundAttachment: "fixed",
          backgroundPosition: "center",
          minHeight: "100vh",
        }}
      >
        {/* Navbar stays visible on all routes */}
        <Navbar />

        <Routes>
          {/* Home Page */}
          <Route
            path="/"
            element={
              <>
                <Hero />
                <Skills />
                <Jobs />
                <Projects />
                <Contact />
                <Footer />
              </>
            }
          />

          {/* Meet CEO Page */}
          <Route
            path="/meet-ceo"
            element={
              <>
                <MeetCEO />
                <Footer />
              </>
            }
          />

          {/* Add more routes if needed */}
        </Routes>
      </Box>
    </Router>
  );
}

export default App;
