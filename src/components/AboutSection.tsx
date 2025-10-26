import React from 'react';
import { Link } from 'react-router-dom';
import { Target, ShieldCheck, MapPin, BadgeCheck, Users } from 'lucide-react';

const cards = [
  {
    icon: <Target className="h-6 w-6 text-saas-orange" />,
    title: 'Our Vision',
    description:
      "To be India's most trusted and sought-after provider of security and facilities management services by setting the benchmark for safety, efficiency, and client satisfaction while leading through innovation and continuous improvement.",
  },
  {
    icon: <ShieldCheck className="h-6 w-6 text-saas-orange" />,
    title: 'Our Mission',
    description:
      'Deliver exceptional, customized security and facility management services that ensure safety, comfort, and peace of mind—with rapid response, professional conduct, and the highest standards of integrity and service excellence.',
  },
  {
    icon: <BadgeCheck className="h-6 w-6 text-saas-orange" />,
    title: 'Key Differentiators',
    description:
      'Rapid response 24/7, ex-Army led supervision, tech-enabled monitoring, strong audit culture, tailored SOPs with clear SLAs, compliance-first operations, and transparent reporting.',
  },
];

const AboutSection = () => {
  return (
    <div className="bg-saas-black py-16 md:py-24">
      <div className="section-container">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            About <span className="gradient-text">Grand Masters</span>
          </h2>
          <p className="text-gray-400">
            Grandmasters Facilities Private Limited, headquartered in Delhi, provides integrated security and facilities
            management solutions led by a seasoned team including ex-Army and Defence professionals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((c, i) => (
            <div key={i} className="reveal tilt bg-saas-darkGray p-6 rounded-xl border border-gray-800 hover:border-saas-orange/50 transition-all duration-300 card-shadow">
              <div className="bg-saas-orange/10 w-12 h-12 flex items-center justify-center rounded-lg mb-4">{c.icon}</div>
              <h3 className="text-xl font-semibold mb-2 text-white">{c.title}</h3>
              <p className="text-gray-400">{c.description}</p>
            </div>
          ))}
        </div>

        {/* Quick links: text-only boxes */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          <Link to="/branches" className="group block">
            <div className="reveal tilt bg-saas-darkGray rounded-xl border border-gray-800 overflow-hidden card-shadow transition hover:border-saas-orange/60">
              <div className="px-5 py-4 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-saas-orange" />
                    <h4 className="text-base md:text-lg font-semibold text-white">Branches</h4>
                  </div>
                  <p className="text-gray-400 text-xs md:text-sm mt-1">Pan-India presence</p>
                </div>
                <span className="btn-primary px-3 py-1 text-xs md:text-sm">View</span>
              </div>
            </div>
          </Link>

          <Link to="/certifications" className="group block">
            <div className="reveal tilt bg-saas-darkGray rounded-xl border border-gray-800 overflow-hidden card-shadow transition hover:border-saas-orange/60">
              <div className="px-5 py-4 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <BadgeCheck className="h-4 w-4 text-saas-orange" />
                    <h4 className="text-base md:text-lg font-semibold text-white">Certifications</h4>
                  </div>
                  <p className="text-gray-400 text-xs md:text-sm mt-1">ISO & Startup India</p>
                </div>
                <span className="btn-primary px-3 py-1 text-xs md:text-sm">View</span>
              </div>
            </div>
          </Link>

          <Link to="/clientele" className="group block">
            <div className="reveal tilt bg-saas-darkGray rounded-xl border border-gray-800 overflow-hidden card-shadow transition hover:border-saas-orange/60">
              <div className="px-5 py-4 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-saas-orange" />
                    <h4 className="text-base md:text-lg font-semibold text-white">Our Clientele</h4>
                  </div>
                  <p className="text-gray-400 text-xs md:text-sm mt-1">Trusted by leading brands</p>
                </div>
                <span className="btn-primary px-3 py-1 text-xs md:text-sm">View</span>
              </div>
            </div>
          </Link>

          

          <Link to="/about/key-differentiators" className="group block">
            <div className="reveal tilt bg-saas-darkGray rounded-xl border border-gray-800 overflow-hidden card-shadow transition hover:border-saas-orange/60">
              <div className="px-5 py-4 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <BadgeCheck className="h-4 w-4 text-saas-orange" />
                    <h4 className="text-base md:text-lg font-semibold text-white">Key Differentiators</h4>
                  </div>
                  <p className="text-gray-400 text-xs md:text-sm mt-1">Distinct advantages we deliver</p>
                </div>
                <span className="btn-primary px-3 py-1 text-xs md:text-sm">View</span>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AboutSection;
