
import React from 'react';
import { Shield, Flame, Moon, AlertTriangle, Cpu, Bot } from 'lucide-react';

const features = [
  {
    icon: <Shield className="h-6 w-6 text-saas-orange" />,
    title: 'Manned Guarding',
    description: 'Trained, uniformed, police-verified guards for residential, corporate, industrial and retail sites. 24×7 coverage, first-aid & firefighting trained, supervised and flexible deployments.'
  },
  {
    icon: <Flame className="h-6 w-6 text-saas-orange" />,
    title: 'Fire Safety Systems',
    description: 'Alarms, extinguishers, sprinklers and emergency lighting with routine inspection, maintenance and compliance support.'
  },
  {
    icon: <Moon className="h-6 w-6 text-saas-orange" />,
    title: 'Night Patrolling',
    description: 'Regular site patrols with lock status verification, surveillance and monitoring for premises safety.'
  },
  {
    icon: <AlertTriangle className="h-6 w-6 text-saas-orange" />,
    title: 'Quick Response Team (QRT)',
    description: '24/7 standby readiness; rapid deployment with skilled marshals, bouncers and guards for incident response.'
  },
  {
    icon: <Cpu className="h-6 w-6 text-saas-orange" />,
    title: 'Technologically Skilled Team',
    description: 'Digital onboarding, visitor management, incident tracking and advanced surveillance handling by trained personnel.'
  },
  {
    icon: <Bot className="h-6 w-6 text-saas-orange" />,
    title: 'AI-Enhanced Security',
    description: 'Intelligent surveillance, license plate and facial recognition, predictive threat analysis and touchless access control.'
  }
];

const FeaturesSection = () => {
  return (
    <div className="bg-saas-black py-16 md:py-24">
      <div className="section-container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="text-gray-400">
            Integrated security and facility management designed for safety, efficiency and peace of mind.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="bg-saas-darkGray p-6 rounded-xl border border-gray-800 hover:border-saas-orange/50 transition-all duration-300 card-shadow"
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <div className="bg-saas-orange/10 w-12 h-12 flex items-center justify-center rounded-lg mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturesSection;
