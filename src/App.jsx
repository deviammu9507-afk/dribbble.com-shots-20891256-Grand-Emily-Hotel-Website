import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Overview from './components/Overview';
import Amenities from './components/Amenities';
import Gallery from './components/Gallery';
import BookingCTA from './components/BookingCTA';
import Footer from './components/Footer';
import SmoothScroll from './components/SmoothScroll';
import Rooms from './components/Rooms';

export default function App() {
  return (
    <SmoothScroll>
      <div className="relative w-full">
        <Navbar />
        <Hero />
        <Overview />
        <Amenities />
        <Rooms />
        <Gallery />
        <BookingCTA />
        <Footer />
      </div>
    </SmoothScroll>
  );
}
