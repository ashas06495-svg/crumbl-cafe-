/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SocialProof from './components/SocialProof';
import About from './components/About';
import Menu from './components/Menu';
import Experience from './components/Experience';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Location from './components/Location';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Cart from './components/Cart';
import { CartProvider } from './context/CartContext';
import LoadingScreen from './components/LoadingScreen';
import TapEffect from './components/TapEffect';
import MobileStickyCTA from './components/MobileStickyCTA';
import { useState, useEffect } from 'react';

import OfferBanner from './components/OfferBanner';
import Reservation from './components/Reservation';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  // Scroll to top on mount to ensure loading screen views properly
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isLoading]);

  return (
    <CartProvider>
      <div className="bg-cafe-dark bg-grain min-h-screen font-sans selection:bg-cafe-gold selection:text-cafe-dark pb-16 md:pb-0">
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
        <Navbar />
        <main>
          <Hero />
          <SocialProof />
          <About />
          <OfferBanner />
          <Menu />
          <Experience />
          <Gallery />
          <div id="reviews">
            <Testimonials />
          </div>
          <Reservation />
          <Location />
        </main>
        <Footer />
        <div className="hidden md:block">
          <FloatingWhatsApp />
        </div>
        <MobileStickyCTA />
        <Cart />
        <TapEffect />
      </div>
    </CartProvider>
  );
}
