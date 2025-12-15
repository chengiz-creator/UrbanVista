import React, { useState } from 'react';
import SectionTitle from './SectionTitle';
import { Quote } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  position: string;
  image: string;
  quote: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Rajesh Kumar",
    position: "IT Professional",
    image: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=300",
    quote: "We never came across anyone so dedicated to their work, before meeting with UrbanVistaa. They are our most reliable partner. From the start of the project to get all legal clearances and amenities, they've been fantastic."
  },
  {
    id: 2,
    name: "Priya Sharma",
    position: "Business Owner",
    quote: "We have for the better part of the past decade been happy with our investment in UrbanVistaa properties. Their after-sales support is exceptional, and they've always been transparent and professional.",
    image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=300"
  },
  {
    id: 3,
    name: "Vinod Patel",
    position: "Retired Bank Manager",
    quote: "As a first-time investor, I had many questions and concerns. The team at UrbanVistaa guided me through every step of the process, making it stress-free. I'm now a proud owner of a premium plot.",
    image: "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=300"
  }
];

const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  const goToTestimonial = (index: number) => {
    setActiveIndex(index);
  };

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <SectionTitle
          heading="TESTIMONIALS"
          subheading="What our clients say about us"
        />

        <div className="flex flex-col lg:flex-row items-center mt-10 gap-8">
          <div className="w-full lg:w-1/3">
            <div className="relative w-full h-72 md:h-96 bg-gray-200 rounded-lg overflow-hidden">
              {testimonials.map((testimonial, index) => (
                <div
                  key={testimonial.id}
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    activeIndex === index ? 'opacity-100' : 'opacity-0 pointer-events-none'
                  }`}
                >
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="w-full lg:w-2/3 bg-gray-50 p-8 rounded-lg relative">
            <Quote className="absolute top-6 left-6 text-primary-200 opacity-50" size={64} />

            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className={`transition-opacity duration-500 relative z-10 ${
                  activeIndex === index ? 'opacity-100' : 'opacity-0 absolute inset-0 pointer-events-none'
                }`}
              >
                <blockquote className="text-lg italic text-gray-600 mb-6 pl-6">
                  "{testimonial.quote}"
                </blockquote>

                <div className="flex items-center">
                  <div>
                    <h4 className="font-semibold text-primary-500">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500">{testimonial.position}</p>
                  </div>
                </div>
              </div>
            ))}

            <div className="mt-8 flex justify-between items-center">
              <div className="flex space-x-1">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToTestimonial(index)}
                    className={`w-3 h-3 rounded-full transition-colors ${
                      activeIndex === index ? 'bg-primary-500' : 'bg-gray-300'
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <div className="flex space-x-2">
                <button
                  onClick={prevTestimonial}
                  className="p-2 rounded-full border border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white transition"
                  aria-label="Previous testimonial"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="15 18 9 12 15 6"></polyline>
                  </svg>
                </button>
                <button
                  onClick={nextTestimonial}
                  className="p-2 rounded-full border border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white transition"
                  aria-label="Next testimonial"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;