import React from 'react';

const branches = [
  { city: 'Delhi (Corporate Office)', address: 'Pankaj Plaza, Plot No 61 G5, Ground Floor, Sector 20 Dwarka, New Delhi 110077' },
  { city: 'Gurugram', address: '598, Sector 22B, Lower Ground Floor, Gurugram, Haryana 122015' },
  { city: 'Noida', address: 'Plot No GH-02 Commercial Complex, Supertech Sector Omicron-1, Greater Noida, Uttar Pradesh 201308' },
  { city: 'Agra', address: 'Shop No.-1, Forest Road, Tehsil Bah, Agra, Uttar Pradesh 283104' },
  { city: 'Punjab', address: '0025, Singla Complex, Octrai No-04, Fatehgarh Sahib, Punjab 140406' },
  { city: 'Chandigarh', address: '79, Maheshpur (Village) Road, Shimla ExpressWay, Panchkula 133302' },
];

const BranchesSection = () => {
  return (
    <div className="bg-saas-black py-16 md:py-24 border-t border-gray-800">
      <div className="section-container">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Our <span className="gradient-text">Branches</span>
          </h2>
          <p className="text-gray-400">Pan-India presence for responsive support and service delivery.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {branches.map((b, i) => (
            <div key={i} className="bg-saas-darkGray p-6 rounded-xl border border-gray-800 card-shadow">
              <h3 className="text-lg font-semibold text-white mb-2">{b.city}</h3>
              <p className="text-gray-400 text-sm">{b.address}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BranchesSection;
