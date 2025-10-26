import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CertificationsSection from '@/components/CertificationsSection';

const CertificationsPage = () => {
  return (
    <div className="min-h-screen bg-saas-black text-white">
      <Navbar />
      <main>
        <section className="bg-saas-black py-12 md:py-16 border-b border-gray-800">
          <div className="section-container text-center">
            <nav className="text-sm text-gray-400 mb-4 text-left">
              <a href="/" className="hover:text-white">Home</a>
              <span className="mx-2">/</span>
              <span className="text-white">Certifications</span>
            </nav>
            <h1 className="text-3xl md:text-5xl font-bold mb-3">Our <span className="gradient-text">Certifications</span></h1>
            <p className="text-gray-400 max-w-2xl mx-auto">Recognitions and standards that validate our commitment to quality, safety, and customer care.</p>
          </div>
        </section>
        <CertificationsSection />
      </main>
      <Footer />
    </div>
  );
};

export default CertificationsPage;
