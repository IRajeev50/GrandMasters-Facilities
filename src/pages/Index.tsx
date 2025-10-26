import React from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import FeaturesSection from '@/components/FeaturesSection';
import PricingSection from '@/components/PricingSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import FaqSection from '@/components/FaqSection';
import CtaSection from '@/components/CtaSection';
import ContactSection from '@/components/ContactSection';
import BranchesSection from '@/components/BranchesSection';
import CertificationsSection from '@/components/CertificationsSection';
import ClienteleSection from '@/components/ClienteleSection';
import Footer from '@/components/Footer';
import AboutSection from '@/components/AboutSection';

const Index = () => {
  return (
    <div className="min-h-screen bg-saas-black text-white">
      <Navbar />
      <main>
        <div id="home"><HeroSection /></div>

        <div id="about"><AboutSection /></div>
        <div id="features"><FeaturesSection /></div>
        <div id="industries"><PricingSection /></div>
        <div id="testimonials"><TestimonialsSection /></div>
        <div id="faq"><FaqSection /></div>
        <div id="cta"><CtaSection /></div>
        <div id="contact"><ContactSection /></div>
        {/* Branches, Certifications, and Clientele moved to standalone pages */}
      </main>
      <Footer />
    </div>
  );
};

export default Index;
