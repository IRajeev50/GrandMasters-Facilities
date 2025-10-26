import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { BadgeCheck } from 'lucide-react';

const points: string[] = [
  'Rapid response with 24/7 control room and QRT coverage',
  'Highly trained, vetted workforce led by ex-Army supervision',
  'Tech-enabled monitoring: GPS patrols, digital attendance, incident logs',
  'Strong audit culture with night checks and surprise inspections',
  'Tailored SOPs per site with measurable SLAs and KPIs',
  'Pan-India presence with centralized coordination',
  'Compliance-first operations: ESI, PF, Wages, Insurance, PSARA',
  'Transparent reporting and monthly performance reviews',
  'Proactive risk assessments and site surveys before deployment',
  'Customer-first escalation matrix and dedicated account management',
];

const KeyDifferentiatorsPage: React.FC = () => {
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
              <span className="text-white">Key Differentiators</span>
            </nav>

            <div className="max-w-3xl mx-auto text-center mb-10">
              <h1 className="text-3xl md:text-5xl font-bold mb-4">
                Key <span className="gradient-text">Differentiators</span>
              </h1>
              <p className="text-gray-400">
                Distinct advantages that make Grand Masters a reliable partner for security and facilities management.
              </p>
            </div>

            <div className="max-w-5xl mx-auto bg-saas-darkGray p-6 md:p-10 rounded-xl border border-gray-800 card-shadow">
              <div className="bg-saas-orange/10 w-14 h-14 flex items-center justify-center rounded-lg mb-6 mx-auto">
                <BadgeCheck className="h-7 w-7 text-saas-orange" />
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-300">
                {points.map((p, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="mt-1 inline-flex items-center justify-center w-5 h-5 rounded bg-saas-orange/15">
                      <BadgeCheck className="w-3.5 h-3.5 text-saas-orange" />
                    </span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default KeyDifferentiatorsPage;
