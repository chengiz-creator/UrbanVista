import React from 'react';
import { ArrowRight } from 'lucide-react';

const CallToAction: React.FC = () => {
  return (
    <section className="relative py-16 bg-primary-600 text-white overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[url('https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1600')] bg-cover bg-center"></div>
      
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
        <svg
          className="absolute top-0 right-0 opacity-10 h-full"
          viewBox="0 0 512 512"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="256" cy="256" r="240" stroke="white" strokeWidth="32" />
          <circle cx="256" cy="256" r="192" stroke="white" strokeWidth="32" />
          <circle cx="256" cy="256" r="144" stroke="white" strokeWidth="32" />
        </svg>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Find Your Perfect Investment Opportunity?</h2>
          <p className="text-xl mb-8 text-gray-200">
            Join thousands of satisfied investors. Our expert team is ready to guide you through your real estate investment journey.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="/contact"
              className="px-8 py-4 bg-secondary-500 text-white font-semibold rounded-md hover:bg-secondary-600 transition duration-300 flex items-center justify-center"
            >
              Schedule a Consultation
              <ArrowRight className="ml-2" size={18} />
            </a>
            <a
              href="/properties"
              className="px-8 py-4 bg-white text-primary-500 font-semibold rounded-md hover:bg-gray-100 transition duration-300"
            >
              Browse Properties
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;