import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import FeaturedGames from "./components/FeaturedGames";
import StatsSection from "./components/StatsSection";
import TestimonialsSection from "./components/TestimonialsSection";
import ContactSection from "./components/ContactSection";
import DownloadButton from "./components/DownloadButton";

const Portfolio = () => {
  return (
    <div className="min-h-screen bg-[#06060a]">
      <Navbar />
      <DownloadButton />
      <HeroSection />
      <FeaturedGames />
      <StatsSection />
      <TestimonialsSection />
      <ContactSection />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#1a1a2e',
            border: '1px solid rgba(255,255,255,0.08)',
            color: '#fff',
          },
        }}
      />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Portfolio />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
