import React, { useState, useEffect } from 'react';
import image1 from '../assets/1.png';
import image2 from '../assets/2.jpg';
import image3 from '../assets/3.jpg';
import InquiryForm from './InquiryForm';

const HeroSection: React.FC = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const images = [image1, image2, image3];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(timer);
  }, []);

  return (
    <section 
      className="relative min-h-screen md:min-h-[80vh] flex items-center bg-cover bg-center bg-no-repeat transition-all duration-1000 bg-fixed md:bg-scroll" 
      style={{
        backgroundImage: `url(${images[currentImage]})`,
        backgroundPosition: 'center',
        backgroundSize: 'cover',
      }}
    >
      <div className="absolute inset-0 bg-primary-900/40"></div>
      
      <div className="container mx-auto px-4 z-10 flex flex-col lg:flex-row items-center justify-end pt-20 md:pt-0">
        <div className="w-full lg:w-4/12 mt-8 lg:mt-0 lg:ml-8">
          <InquiryForm />
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/40 to-transparent"></div>
    </section>
  );
};

export default HeroSection;