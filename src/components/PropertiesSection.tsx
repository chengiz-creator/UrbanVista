import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import PropertyCard from './PropertyCard';
import SectionTitle from './SectionTitle';

// Sample property data
const properties = [
  {
    id: 1,
    image: 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg', // Residential layout
    title: 'Mysore Layout',
    location: 'Mysore',
    price: 'Starting from ₹2000/sq.ft',
    area: 'Various sizes available',
    category: 'residential'
  },
  {
    id: 2,
    image: 'https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg', // Premium residential
    title: 'Abhinava Layout',
    location: 'Bannur Road',
    price: 'Starting from ₹4000/sq.ft',
    area: 'Premium plots',
    category: 'residential'
  },
  {
    id: 3,
    image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg', // Commercial area
    title: 'Mysore Layout / TVS Factory',
    location: 'Mysore Industrial Area',
    price: 'Starting from ₹2000/sq.ft',
    area: 'Commercial & Residential',
    category: 'commercial'
  },
  {
    id: 4,
    image: 'https://images.pexels.com/photos/1438832/pexels-photo-1438832.jpeg', // Gated community
    title: 'Devappa Garden 💬',
    location: 'Bannur Road',
    price: 'Starting from ₹2700/sq.ft',
    area: 'Gated community',
    category: 'residential'
  },
  {
    id: 5,
    image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg', // Approved layout
    title: 'Vinayas Groups DTCP Layout',
    location: 'T Narsipura Road',
    price: 'Starting from ₹2800/sq.ft',
    area: 'DTCP Approved',
    category: 'residential'
  }
];

const PropertiesSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [visibleCount, setVisibleCount] = useState(3);

  // Adjust visible items based on screen width
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setVisibleCount(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCount(2);
      } else {
        setVisibleCount(3);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const scrollNext = () => {
    if (activeIndex < properties.length - visibleCount) {
      setActiveIndex(activeIndex + 1);
    }
  };

  const scrollPrev = () => {
    if (activeIndex > 0) {
      setActiveIndex(activeIndex - 1);
    }
  };

  useEffect(() => {
    if (scrollRef.current) {
      const scrollAmount = activeIndex * (scrollRef.current.scrollWidth / properties.length);
      scrollRef.current.scrollTo({
        left: scrollAmount,
        behavior: 'smooth',
      });
    }
  }, [activeIndex]);

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <SectionTitle
          heading="FEATURED LAYOUTS"
          subheading="Discover our premium property selections"
        />
        
        <div className="relative mt-10">
          {/* Navigation Buttons */}
          <div className="flex justify-end gap-2 mb-6">
            <button
              onClick={scrollPrev}
              disabled={activeIndex === 0}
              className={`p-2 rounded-full border ${
                activeIndex === 0
                  ? 'border-gray-200 text-gray-300 cursor-not-allowed'
                  : 'border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white'
              } transition`}
              aria-label="Previous property"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={scrollNext}
              disabled={activeIndex >= properties.length - visibleCount}
              className={`p-2 rounded-full border ${
                activeIndex >= properties.length - visibleCount
                  ? 'border-gray-200 text-gray-300 cursor-not-allowed'
                  : 'border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white'
              } transition`}
              aria-label="Next property"
            >
              <ChevronRight size={20} />
            </button>
          </div>
          
          {/* Properties Carousel */}
          <div
            ref={scrollRef}
            className="flex overflow-x-hidden -mx-4 scroll-smooth"
          >
            {properties.map((property) => (
              <div key={property.id} className="px-4 min-w-full md:min-w-[50%] lg:min-w-[33.333%] transition-all duration-300">
                <PropertyCard
                  image={property.image}
                  title={property.title}
                  location={property.location}
                  price={property.price}
                  area={property.area}
                />
              </div>
            ))}
          </div>
          
          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 gap-2">
            {Array.from({ length: properties.length - visibleCount + 1 }).map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-3 h-3 rounded-full ${
                  activeIndex === index ? 'bg-primary-500' : 'bg-gray-300'
                } transition-colors duration-300`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PropertiesSection;