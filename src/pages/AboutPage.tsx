import React from 'react';
import SectionTitle from '../components/SectionTitle';
import FeaturesSection from '../components/FeaturesSection';
import CallToAction from '../components/CallToAction';

const AboutPage: React.FC = () => {
  return (
    <div>
      <div className="bg-primary-500 py-16 text-white">
        <div className="container mx-auto px-4">
          <SectionTitle 
            heading="ABOUT URBANVISTAA" 
            light={true} 
          />
          <p className="text-center max-w-3xl mx-auto text-lg">
            Your trusted partner in premium real estate investments since 2000
          </p>
        </div>
      </div>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="w-full md:w-1/2">
              <h2 className="text-3xl font-bold text-primary-500 mb-6 relative pb-3">
                Our Story
                <span className="absolute bottom-0 left-0 w-12 h-1 bg-secondary-500"></span>
              </h2>
              <p className="text-gray-700 mb-4">
                Founded in 2000, UrbanVistaa has established itself as a premier real estate developer with a focus on creating exceptional residential and investment properties across India. Our journey began with a simple vision: to transform the real estate landscape by offering premium properties with uncompromising quality and transparency.
              </p>
              <p className="text-gray-700 mb-4">
                Over the past 25 years, we've successfully delivered more than 50 projects, creating communities that enhance the quality of life for our residents and delivering excellent returns for our investors. Our team of experienced professionals is dedicated to excellence in every aspect of property development.
              </p>
              <p className="text-gray-700">
                At UrbanVistaa, we don't just build properties; we craft living experiences that stand the test of time. Our attention to detail, commitment to quality, and customer-first approach have made us a trusted name in the real estate industry.
              </p>
            </div>
            <div className="w-full md:w-1/2">
              <img 
                src="https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="UrbanVistaa Team" 
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <SectionTitle 
            heading="OUR VISION & MISSION" 
            subheading="Driving excellence in real estate" 
          />
          
          <div className="grid md:grid-cols-2 gap-8 mt-10">
            <div className="bg-white p-8 rounded-lg shadow-card">
              <h3 className="text-2xl font-bold text-primary-500 mb-4">Our Vision</h3>
              <p className="text-gray-700">
                To be the most trusted and innovative real estate developer, creating exceptional living spaces that enrich lives and communities while delivering superior value to all stakeholders.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-card">
              <h3 className="text-2xl font-bold text-primary-500 mb-4">Our Mission</h3>
              <p className="text-gray-700">
                To develop premium real estate properties that exceed expectations through innovative design, quality construction, and impeccable service, while maintaining the highest standards of integrity, transparency, and sustainability.
              </p>
            </div>
          </div>
        </div>
      </section>

      <FeaturesSection />
      
      <section className="py-16">
        <div className="container mx-auto px-4">
          <SectionTitle 
            heading="OUR VALUES" 
            subheading="The principles that guide everything we do" 
          />
          
          <div className="grid md:grid-cols-3 gap-6 mt-10">
            <div className="p-6 border-l-4 border-primary-500 hover:bg-primary-50 transition-colors">
              <h3 className="text-xl font-semibold text-primary-500 mb-3">Integrity</h3>
              <p className="text-gray-700">
                We uphold the highest ethical standards in all our dealings, ensuring transparency and honesty in every interaction.
              </p>
            </div>
            
            <div className="p-6 border-l-4 border-primary-500 hover:bg-primary-50 transition-colors">
              <h3 className="text-xl font-semibold text-primary-500 mb-3">Excellence</h3>
              <p className="text-gray-700">
                We are committed to delivering exceptional quality in our properties and services, constantly striving to exceed expectations.
              </p>
            </div>
            
            <div className="p-6 border-l-4 border-primary-500 hover:bg-primary-50 transition-colors">
              <h3 className="text-xl font-semibold text-primary-500 mb-3">Innovation</h3>
              <p className="text-gray-700">
                We embrace new ideas and technologies to create modern, efficient, and sustainable living spaces.
              </p>
            </div>
            
            <div className="p-6 border-l-4 border-primary-500 hover:bg-primary-50 transition-colors">
              <h3 className="text-xl font-semibold text-primary-500 mb-3">Customer Focus</h3>
              <p className="text-gray-700">
                We place our customers at the center of everything we do, listening to their needs and providing exceptional service.
              </p>
            </div>
            
            <div className="p-6 border-l-4 border-primary-500 hover:bg-primary-50 transition-colors">
              <h3 className="text-xl font-semibold text-primary-500 mb-3">Sustainability</h3>
              <p className="text-gray-700">
                We are committed to environmentally responsible development practices that minimize our ecological footprint.
              </p>
            </div>
            
            <div className="p-6 border-l-4 border-primary-500 hover:bg-primary-50 transition-colors">
              <h3 className="text-xl font-semibold text-primary-500 mb-3">Community</h3>
              <p className="text-gray-700">
                We strive to create developments that foster a sense of belonging and enhance the communities in which they are located.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CallToAction />
    </div>
  );
};

export default AboutPage;