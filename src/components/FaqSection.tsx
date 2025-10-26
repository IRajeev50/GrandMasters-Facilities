
import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What services does Grand Masters Facilities Private Limited offer?",
    answer:
      "We provide integrated security and facilities management solutions. Core services include Manned Guarding, Fire Safety Systems, Night Patrolling, Quick Response Teams (QRT), and AI‑Enhanced Security. We also deliver facility management like housekeeping, gardening & landscaping, and building maintenance.",
  },
  {
    question: "Are your security personnel trained and verified?",
    answer:
      "Yes. Our team includes seasoned professionals, including ex‑Army and Defence personnel. All guards are trained, uniformed, background‑ and police‑verified, with first‑aid and firefighting training.",
  },
  {
    question: "What industries do you serve?",
    answer:
      "We tailor solutions for Commercial & Corporate, Residential Communities, Retail & Shopping, Healthcare Facilities, Education, Industrial & Manufacturing, Hospitality & Leisure, and more.",
  },
  {
    question: "Is your company certified?",
    answer:
      "Yes. Recognized as a Startup by DPIIT and certified for ‘Providing Security and Facility Services’ with ISO 9001:2015 (Quality), ISO 14001:2015 (Environmental), and ISO 45001:2018 (OH&S).",
  },
  {
    question: "How can I contact you for a consultation?",
    answer:
      "Reach our corporate office in Delhi. Call +91 9289260056 or +91 9289260057, or email info@gmsfacilities.co.in.",
  },
];

const FaqSection = () => {
  return (
    <div className="bg-saas-black py-16 md:py-24 border-t border-gray-800">
      <div className="section-container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-gray-400">
            Find answers about our services, team training, industries we serve, certifications, and how to reach us.
          </p>
        </div>
        
        <div className="max-w-3xl mx-auto bg-saas-darkGray rounded-xl p-6 md:p-8 border border-gray-800 card-shadow">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-b border-gray-800 last:border-0">
                <AccordionTrigger className="text-left text-white hover:text-saas-orange py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-400 pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </div>
  );
};

export default FaqSection;
