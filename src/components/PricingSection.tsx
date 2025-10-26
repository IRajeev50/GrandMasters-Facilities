
import React from 'react';
import { Building2, ShoppingBag, Home, Hospital, GraduationCap, Factory, Hotel, Landmark, TrainFront, Banknote } from 'lucide-react';

const industries = [
  { icon: <Building2 className="h-6 w-6 text-saas-orange" />, name: 'Commercial & Corporate', desc: 'Office complexes, business parks, executive HQs' },
  { icon: <ShoppingBag className="h-6 w-6 text-saas-orange" />, name: 'Retail & Shopping', desc: 'Malls, supermarkets, standalone stores' },
  { icon: <Home className="h-6 w-6 text-saas-orange" />, name: 'Residential Communities', desc: 'Gated societies, apartments, high-rises' },
  { icon: <Hospital className="h-6 w-6 text-saas-orange" />, name: 'Healthcare Facilities', desc: 'Hospitals, clinics, urgent care centers' },
  { icon: <GraduationCap className="h-6 w-6 text-saas-orange" />, name: 'Education & Campus', desc: 'Schools, colleges, universities' },
  { icon: <Factory className="h-6 w-6 text-saas-orange" />, name: 'Industrial & Manufacturing', desc: 'Factories, logistics hubs, plants, warehouses' },
  { icon: <Hotel className="h-6 w-6 text-saas-orange" />, name: 'Hospitality & Leisure', desc: 'Hotels, resorts, casinos, venues' },
  { icon: <Landmark className="h-6 w-6 text-saas-orange" />, name: 'Government & Public', desc: 'Municipal buildings, courts, parks' },
  { icon: <TrainFront className="h-6 w-6 text-saas-orange" />, name: 'Transportation & Infra', desc: 'Airports, ports, transit hubs, utilities' },
  { icon: <Banknote className="h-6 w-6 text-saas-orange" />, name: 'Financial Institutions', desc: 'Banks, ATMs, corporate vaults' },
];

const PricingSection = () => {
  return (
    <div className="bg-gradient-to-b from-saas-darkGray to-saas-black py-16 md:py-24">
      <div className="section-container">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Industries <span className="gradient-text">We Serve</span>
          </h2>
          <p className="text-gray-400 mb-8">
            Tailored solutions across sectors to protect people, property and operations.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.map((item, index) => (
            <div key={index} className="bg-saas-darkGray p-6 rounded-xl border border-gray-800 hover:border-saas-orange/50 transition-all duration-300 card-shadow">
              <div className="bg-saas-orange/10 w-12 h-12 flex items-center justify-center rounded-lg mb-4">
                {item.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">{item.name}</h3>
              <p className="text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PricingSection;
