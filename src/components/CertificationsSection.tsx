import React from 'react';

type CertItem = {
  title: string;
  details: string;
  img: string;
  alt: string;
};

// Place images in public/images/certifications/ with the filenames below
const certifications: CertItem[] = [
  {
    title: 'ISO 10002:2018',
    details: 'Customer Complaint Handling Management System',
    img: '/images/certifications/iso-10002.jpg',
    alt: 'ISO 10002:2018 Certificate',
  },
  {
    title: 'Startup India Recognition',
    details: 'CERTIFICATE NO: DIPP165494. Recognized by DPIIT; incorporated on 05-10-2021.',
    img: '/images/certifications/startup-india.jpg',
    alt: 'Startup India Certificate of Recognition',
  },
  {
    title: 'ISO 9001:2015',
    details: 'Quality Management System',
    img: '/images/certifications/iso-9001.jpg',
    alt: 'ISO 9001:2015 Certificate',
  },
  {
    title: 'ISO 45001:2018',
    details: 'Occupational Health & Safety Management System',
    img: '/images/certifications/iso-45001.jpg',
    alt: 'ISO 45001:2018 Certificate',
  },
  {
    title: 'ISO 14001:2015',
    details: 'Environmental Management System',
    img: '/images/certifications/iso-14001.jpg',
    alt: 'ISO 14001:2015 Certificate',
  },
  {
    title: 'MSME Certification',
    details: 'Provided documentation',
    img: '/images/certifications/cert-6.jpg',
    alt: 'Additional Certification',
  },
];

const CertificationsSection = () => {
  return (
    <div className="bg-saas-black py-16 md:py-24 border-t border-gray-800">
      <div className="section-container">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Our <span className="gradient-text">Certifications</span>
          </h2>
          <p className="text-gray-400">
            Scope for all certifications: Providing Security and Facility Services.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((c, i) => (
            <figure key={i} className="reveal tilt bg-saas-darkGray rounded-xl border border-gray-800 overflow-hidden card-shadow">
              <div className="aspect-[3/2] bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                {/* object-contain ensures different certificate aspect ratios fit */}
                <img
                  src={c.img}
                  alt={c.alt}
                  loading="lazy"
                  className="h-full w-full object-contain p-3 transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <figcaption className="p-4 border-t border-gray-800">
                <h3 className="text-sm font-semibold text-white">{c.title}</h3>
                <p className="text-gray-400 text-xs mt-1">{c.details}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-8 text-gray-400 text-sm text-center">
          Address on certificates: G/F, Plot No. 61, Shop No. GS, Pankaj Plaza, Sector-20, Dwarka-110077, Delhi, India.
        </div>
      </div>
    </div>
  );
};

export default CertificationsSection;
