import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Target } from 'lucide-react';

const VisionPage = () => {
  return (
    <div className="min-h-screen bg-saas-black text-white">
      <Navbar />
      <main>
        <section className="bg-saas-black py-16 md:py-24">
          <div className="section-container">
            <nav className="text-sm text-gray-400 mb-6">
              <a href="/" className="hover:text-white">Home</a>
              <span className="mx-2">/</span>
              <a href="#about" className="hover:text-white">About</a>
              <span className="mx-2">/</span>
              <span className="text-white">Vision</span>
            </nav>
            <div className="max-w-3xl mx-auto text-center mb-10">
              <h1 className="text-3xl md:text-5xl font-bold mb-4">Our <span className="gradient-text">Vision</span></h1>
              <p className="text-gray-400">To be India's most trusted and sought-after provider of security and facilities management services by setting the benchmark for safety, efficiency, and client satisfaction while leading through innovation and continuous improvement.</p>
            </div>
            <div className="max-w-4xl mx-auto bg-saas-darkGray p-8 rounded-xl border border-gray-800 card-shadow">
              <div className="bg-saas-orange/10 w-14 h-14 flex items-center justify-center rounded-lg mb-4 mx-auto"><Target className="h-7 w-7 text-saas-orange"/></div>
              <p className="text-gray-300 text-lg text-center">We aim to elevate standards of protection and upkeep across India, empowering clients to operate with safety, continuity, and confidence.</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default VisionPage;
