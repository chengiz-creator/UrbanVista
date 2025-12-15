import React from 'react';
import SectionTitle from './SectionTitle';
import { Check, TrendingUp, Building } from 'lucide-react';

const WhyInvestSection: React.FC = () => {
  const leftReasons = [
    '10+ km Expressway cuts off travel time to Mysuru to just 1.5 hrs',
    'Pro-growth policies and projects will promote Mysuru\'s growth',
    'Safe, peaceful and secure locality',
    'Highways to 6 regions Mysuru are being upgraded',
    'New IT Parks and expansion will provide better connectivity with bigger flights',
  ];

  const rightReasons = [
    'Part of Chennai-Bengaluru Industrial Corridor (CBIC) which is being developed as "Mysuru-Bengaluru-Chennai Industrial Corridor"',
    'The IT sector is expanding beyond Mysuru',
    'Clean and pollution-free environment in Mysuru',
    'Multinational Logistics Park is being set up which will boost the Industrial Growth',
    'Eco-City project will boost the Economic & Tourism rapidly',
  ];

  return (
    <section className="relative bg-primary-500 text-white py-16">
      <div className="absolute inset-0 opacity-10 bg-[url('https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1600')] bg-cover bg-center"></div>
      <div className="container mx-auto px-4 relative z-10">
        <SectionTitle
          heading="WHY IT'S THE RIGHT TIME TO INVEST IN Mysuru!"
          light={true}
        />
        
        <div className="grid md:grid-cols-2 gap-8 mt-10">
          <div className="space-y-4">
            {leftReasons.map((reason, index) => (
              <div key={index} className="flex items-start">
                <Check className="text-secondary-500 mt-1 flex-shrink-0" size={20} />
                <p className="ml-3">{reason}</p>
              </div>
            ))}
          </div>
          
          <div className="space-y-4">
            {rightReasons.map((reason, index) => (
              <div key={index} className="flex items-start">
                <Check className="text-secondary-500 mt-1 flex-shrink-0" size={20} />
                <p className="ml-3">{reason}</p>
              </div>
            ))}
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-center items-center mt-12 space-y-6 md:space-y-0 md:space-x-8">
          <div className="flex items-center bg-white/10 p-4 rounded-lg">
            <TrendingUp className="text-secondary-500 mr-3" size={24} />
            <div>
              <p className="text-sm text-gray-300">Average Property Appreciation</p>
              <p className="text-xl font-bold">15% Annual</p>
            </div>
          </div>
          
          <div className="flex items-center bg-white/10 p-4 rounded-lg">
            <Building className="text-secondary-500 mr-3" size={24} />
            <div>
              <p className="text-sm text-gray-300">Infrastructure Development</p>
              <p className="text-xl font-bold">$10B Planned</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 160">
          <path
            fill="#ffffff"
            fillOpacity="1"
            d="M0,128L80,117.3C160,107,320,85,480,90.7C640,96,800,128,960,128C1120,128,1280,96,1360,80L1440,64L1440,160L1360,160C1280,160,1120,160,960,160C800,160,640,160,480,160C320,160,160,160,80,160L0,160Z"
          ></path>
        </svg>
      </div>
    </section>
  );
};

export default WhyInvestSection;