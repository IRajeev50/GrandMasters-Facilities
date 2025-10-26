import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Sparkles } from 'lucide-react';

const WhyChooseUsPage = () => {
  return (
    <div className="min-h-screen bg-saas-black text-white">
      <Navbar />
      <main>
        <section className="bg-saas-black py-16 md:py-24">
          <div className="section-container">
            <nav className="text-sm text-gray-400 mb-6">
              <a href="/" className="hover:text-white">Home</a>
              <span className="mx-2">/</span>
              <a href="/#about" className="hover:text-white">About</a>
              <span className="mx-2">/</span>
              <span className="text-white">Why Choose Us</span>
            </nav>
            <div className="max-w-3xl mx-auto text-center mb-10">
              <h1 className="text-3xl md:text-5xl font-bold mb-4">Why <span className="gradient-text">Choose Us</span></h1>
              <p className="text-gray-400">One-stop solution; experienced team guided by retired Army officers; 24/7 support with QRT and night audits; tailored solutions per sector; compliance-driven; technology-enabled monitoring and efficiency.</p>
            </div>
            <div className="max-w-4xl mx-auto bg-saas-darkGray p-8 rounded-xl border border-gray-800 card-shadow">
              <div className="bg-saas-orange/10 w-14 h-14 flex items-center justify-center rounded-lg mb-4 mx-auto"><Sparkles className="h-7 w-7 text-saas-orange"/></div>
              <p className="text-gray-300 text-lg text-center">We combine disciplined supervision and responsive support with smart tools for visibility, accountability, and consistent delivery.</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default WhyChooseUsPage;
