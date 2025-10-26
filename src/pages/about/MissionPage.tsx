import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ShieldCheck } from 'lucide-react';

const MissionPage = () => {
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
              <span className="text-white">Mission</span>
            </nav>
            <div className="max-w-3xl mx-auto text-center mb-10">
              <h1 className="text-3xl md:text-5xl font-bold mb-4">Our <span className="gradient-text">Mission</span></h1>
              <p className="text-gray-400">Deliver exceptional, customized security and facility management services that ensure safety, comfort, and peace of mind—with rapid response, professional conduct, and the highest standards of integrity and service excellence.</p>
            </div>
            <div className="max-w-4xl mx-auto bg-saas-darkGray p-8 rounded-xl border border-gray-800 card-shadow">
              <div className="bg-saas-orange/10 w-14 h-14 flex items-center justify-center rounded-lg mb-4 mx-auto"><ShieldCheck className="h-7 w-7 text-saas-orange"/></div>
              <p className="text-gray-300 text-lg text-center">Our mission drives every engagement—from manned guarding to technology-enabled monitoring—to deliver measurable outcomes and client peace of mind.</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default MissionPage;
