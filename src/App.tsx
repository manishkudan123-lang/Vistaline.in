
import React, { useState, useEffect, useRef } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { flushSync } from 'react-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Showcase from './components/Showcase';
import AllProducts from './components/AllProducts';
import WhyUs from './components/WhyUs';
import Services from './components/Services';
import CTA from './components/CTA';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Marquee from './components/Marquee';
import CatalogueButton from './components/CatalogueButton';
import Gallery from './components/Gallery';
import SEOHead from './components/SEOHead';
import GlassAluminiumLanding from './components/GlassAluminiumLanding';

import {
  HyderabadPage,
  BangalorePage,
  PunePage,
  NagpurPage,
  ChennaiPage,
  CoimbatorePage,
  MysuruPage,
  KochiPage,
  VisakhapatnamPage,
  ThiruvananthapuramPage,
  MumbaiPage,
  HosurPage,
  TumakuruPage,
  KolarPage,
  SalemPage,
  AhmedabadPage,
  TirupatiPage,
  VellorePage,
  CityDynamicRoute,
} from './components/locations';

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF8800] to-[#FFaa44] origin-left z-50"
      style={{ scaleX }}
    />
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function useViewTransition() {
  const location = useLocation();
  const [displayLocation, setDisplayLocation] = useState(location);
  const prevLocation = useRef(location);

  useEffect(() => {
    if (location === prevLocation.current) return;

    prevLocation.current = location;

    const applyTransition = () => {
      if ((document as any).startViewTransition) {
        (document as any).startViewTransition(() => {
          flushSync(() => {
            setDisplayLocation(location);
          });
        });
      } else {
        setDisplayLocation(location);
      }
    };

    queueMicrotask(applyTransition);
  }, [location]);

  return displayLocation;
}

function HomePage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Hero />
      <Marquee />
      <About />
      <WhyUs />
      <Services />
      <CTA />
    </motion.div>
  );
}

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{
        duration: 0.45,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  const displayLocation = location;
  const RoutesWithKey = Routes as any;

  const renderLocation = displayLocation || location;

  return (
    <AnimatePresence mode="wait">
      <RoutesWithKey
        location={renderLocation}
        key={renderLocation.pathname}
      >
        {/* Homepage */}
        <Route path="/" element={<HomePage />} />

        {/* Main Website Pages */}
        <Route
          path="/our-work"
          element={<PageWrapper><Showcase /></PageWrapper>}
        />

        <Route
          path="/products"
          element={<PageWrapper><AllProducts /></PageWrapper>}
        />

        {/* New SEO Landing Page */}
        <Route
          path="/glass-aluminium-solutions"
          element={
            <PageWrapper>
              <GlassAluminiumLanding />
            </PageWrapper>
          }
        />

        <Route
          path="/contact"
          element={
            <PageWrapper>
              <div className="pt-24 pb-12">
                <Contact />
              </div>
            </PageWrapper>
          }
        />

        <Route
          path="/gallery"
          element={<PageWrapper><Gallery /></PageWrapper>}
        />

        {/* Direct City Routes */}
        <Route path="/hyderabad" element={<PageWrapper><HyderabadPage /></PageWrapper>} />
        <Route path="/bangalore" element={<PageWrapper><BangalorePage /></PageWrapper>} />
        <Route path="/pune" element={<PageWrapper><PunePage /></PageWrapper>} />
        <Route path="/nagpur" element={<PageWrapper><NagpurPage /></PageWrapper>} />
        <Route path="/chennai" element={<PageWrapper><ChennaiPage /></PageWrapper>} />
        <Route path="/coimbatore" element={<PageWrapper><CoimbatorePage /></PageWrapper>} />
        <Route path="/koimbotur" element={<PageWrapper><CoimbatorePage /></PageWrapper>} />
        <Route path="/mysuru" element={<PageWrapper><MysuruPage /></PageWrapper>} />
        <Route path="/maysuru" element={<PageWrapper><MysuruPage /></PageWrapper>} />
        <Route path="/kochi" element={<PageWrapper><KochiPage /></PageWrapper>} />
        <Route path="/visakhapatnam" element={<PageWrapper><VisakhapatnamPage /></PageWrapper>} />
        <Route path="/vishakapatnam" element={<PageWrapper><VisakhapatnamPage /></PageWrapper>} />
        <Route path="/thiruvananthapuram" element={<PageWrapper><ThiruvananthapuramPage /></PageWrapper>} />
        <Route path="/triventanampuram" element={<PageWrapper><ThiruvananthapuramPage /></PageWrapper>} />
        <Route path="/mumbai" element={<PageWrapper><MumbaiPage /></PageWrapper>} />
        <Route path="/hosur" element={<PageWrapper><HosurPage /></PageWrapper>} />
        <Route path="/tumakuru" element={<PageWrapper><TumakuruPage /></PageWrapper>} />
        <Route path="/tumkur" element={<PageWrapper><TumakuruPage /></PageWrapper>} />
        <Route path="/kolar" element={<PageWrapper><KolarPage /></PageWrapper>} />
        <Route path="/salem" element={<PageWrapper><SalemPage /></PageWrapper>} />
        <Route path="/ahmedabad" element={<PageWrapper><AhmedabadPage /></PageWrapper>} />
        <Route path="/tirupati" element={<PageWrapper><TirupatiPage /></PageWrapper>} />
        <Route path="/vellore" element={<PageWrapper><VellorePage /></PageWrapper>} />

        {/* Legacy Location Routes */}
        <Route path="/locations/hyderabad" element={<PageWrapper><HyderabadPage /></PageWrapper>} />
        <Route path="/locations/bangalore" element={<PageWrapper><BangalorePage /></PageWrapper>} />
        <Route path="/locations/pune" element={<PageWrapper><PunePage /></PageWrapper>} />
        <Route path="/locations/nagpur" element={<PageWrapper><NagpurPage /></PageWrapper>} />
        <Route path="/locations/chennai" element={<PageWrapper><ChennaiPage /></PageWrapper>} />
        <Route path="/locations/coimbatore" element={<PageWrapper><CoimbatorePage /></PageWrapper>} />
        <Route path="/locations/koimbotur" element={<PageWrapper><CoimbatorePage /></PageWrapper>} />
        <Route path="/locations/mysuru" element={<PageWrapper><MysuruPage /></PageWrapper>} />
        <Route path="/locations/maysuru" element={<PageWrapper><MysuruPage /></PageWrapper>} />
        <Route path="/locations/kochi" element={<PageWrapper><KochiPage /></PageWrapper>} />
        <Route path="/locations/visakhapatnam" element={<PageWrapper><VisakhapatnamPage /></PageWrapper>} />
        <Route path="/locations/vishakapatnam" element={<PageWrapper><VisakhapatnamPage /></PageWrapper>} />
        <Route path="/locations/thiruvananthapuram" element={<PageWrapper><ThiruvananthapuramPage /></PageWrapper>} />
        <Route path="/locations/triventanampuram" element={<PageWrapper><ThiruvananthapuramPage /></PageWrapper>} />
        <Route path="/locations/mumbai" element={<PageWrapper><MumbaiPage /></PageWrapper>} />
        <Route path="/locations/hosur" element={<PageWrapper><HosurPage /></PageWrapper>} />
        <Route path="/locations/tumakuru" element={<PageWrapper><TumakuruPage /></PageWrapper>} />
        <Route path="/locations/tumkur" element={<PageWrapper><TumakuruPage /></PageWrapper>} />
        <Route path="/locations/kolar" element={<PageWrapper><KolarPage /></PageWrapper>} />
        <Route path="/locations/salem" element={<PageWrapper><SalemPage /></PageWrapper>} />
        <Route path="/locations/ahmedabad" element={<PageWrapper><AhmedabadPage /></PageWrapper>} />
        <Route path="/locations/tirupati" element={<PageWrapper><TirupatiPage /></PageWrapper>} />
        <Route path="/locations/vellore" element={<PageWrapper><VellorePage /></PageWrapper>} />

        {/* Dynamic City Route */}
        <Route
          path="/locations/:cityId"
          element={<PageWrapper><CityDynamicRoute /></PageWrapper>}
        />

      </RoutesWithKey>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#FCF9F8] font-sans text-[#1C1B1B]">
        <h1 style={{ color: 'red', fontSize: '40px' }}>
  TEST LANDING PAGE
</h1>
        <SEOHead />
        <ScrollProgress />
        <ScrollToTop />
        <Navbar />
        <AnimatedRoutes />
        <Footer />
        <CatalogueButton />
      </div>
    </BrowserRouter>
  );
}

// Created by Pentaverse Tech
