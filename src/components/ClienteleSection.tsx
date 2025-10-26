import React from 'react';

type ClientLogo = {
  name: string;
  img: string; // public path under /images/clientele/
  alt: string;
};

// Source images from public/Clientele/ when available; fallback to placeholder
const P = '/placeholder.svg';
const clientLogos: ClientLogo[] = [
  { name: 'G.D. Goenka School', img: '/Clientele/Gd Goenka.png', alt: 'G.D. Goenka School' },
  { name: 'Rama Medical College', img: '/Clientele/Rama Medical.png', alt: 'Rama Medical College' },
  { name: 'CK Birla Hospital', img: '/Clientele/CK birla.png', alt: 'CK Birla Hospital' },
  { name: 'Vedanya, Gurugram', img: '/Clientele/vendanya.png', alt: 'Vedanya, Gurugram' },
  { name: 'Sidheshwar Group of Schools', img: '/Clientele/Sidheshwar schol.png', alt: 'Sidheshwar Group of Schools' },
  { name: 'Travel Food Services', img: '/Clientele/tfs.jpg', alt: 'Travel Food Services' },
  { name: 'Malibu Towne', img: '/Clientele/malibu.jpg', alt: 'Malibu Towne' },
  { name: 'Imperial Heritage', img: P, alt: 'Imperial Heritage' },
  { name: 'Healthians®', img: '/Clientele/healthians-logo.jpg', alt: 'Healthians' },
  { name: 'ROF', img: P, alt: 'ROF' },
  { name: 'Shalom Hills International School', img: '/Clientele/SHISlogo-new.png', alt: 'Shalom Hills International School' },
  { name: 'Gurugram University', img: '/Clientele/guheader.jpeg', alt: 'Gurugram University' },
  { name: 'Blue Bells Model School', img: P, alt: 'Blue Bells Model School' },
  { name: 'Invitation Garden', img: P, alt: 'Invitation Garden' },
  { name: 'DPSG Palam Vihar', img: P, alt: 'DPSG Palam Vihar' },
  { name: 'Hotel Classic', img: '/Clientele/Hotel Classic.jpg', alt: 'Hotel Classic' },
  { name: 'निमल (Nirmal)', img: P, alt: 'Nirmal' },
  { name: 'Headstart Gurgaon', img: '/Clientele/logo.png', alt: 'Headstart Gurgaon' },
];

const ClienteleSection = () => {
  return (
    <div className="bg-saas-black py-16 md:py-24 border-t border-gray-800">
      <div className="section-container">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Our <span className="gradient-text">Clientele</span>
          </h2>
          <p className="text-gray-400">Proudly serving diverse sectors across India.</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
          {clientLogos.map((c, i) => (
            <figure key={i} className="reveal tilt bg-saas-darkGray rounded-lg border border-gray-800 card-shadow p-3 flex flex-col items-center justify-center transition hover:border-saas-orange/50">
              <div className="w-full h-16 sm:h-20 md:h-24 lg:h-28 flex items-center justify-center">
                <img
                  src={c.img}
                  alt={c.alt}
                  loading="lazy"
                  className="max-h-full max-w-full object-contain grayscale hover:grayscale-0 transition"
                  onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/placeholder.svg'; }}
                />
              </div>
              <figcaption className="mt-2 text-[11px] md:text-xs text-gray-300 text-center">{c.name}</figcaption>
            </figure>
          ))}
        </div>

        {/* Marquee showcase */}
        <div className="mt-10 overflow-hidden">
          <div className="marquee-track flex items-center gap-10 opacity-70 hover:opacity-100">
            {[...clientLogos, ...clientLogos].map((c, i) => (
              <img
                key={`mq-${i}-${c.name}`}
                src={c.img}
                alt={c.alt}
                className="h-10 sm:h-12 object-contain"
                onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/placeholder.svg'; }}
                loading="lazy"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClienteleSection;
