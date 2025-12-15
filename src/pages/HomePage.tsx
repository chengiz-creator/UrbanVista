import React from 'react';
import HeroSection from '../components/HeroSection';
import PropertiesSection from '../components/PropertiesSection';
import WhyInvestSection from '../components/WhyInvestSection';
import FeaturesSection from '../components/FeaturesSection';
// import TestimonialsSection from '../components/TestimonialsSection';
import BlogSection from '../components/BlogSection';
import CallToAction from '../components/CallToAction';
import { Helmet } from 'react-helmet-async';

const HomePage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>UrbanVistaa | Premium Real Estate Investment</title>
        <meta 
          name="description" 
          content="Explore premium real estate investment opportunities with UrbanVistaa. Residential plots and properties for discerning investors and home-buyers."
        />
      </Helmet>
      <HeroSection />
      <PropertiesSection />
      <WhyInvestSection />
      <FeaturesSection />
      {/* <TestimonialsSection /> */}
      <BlogSection />
      <CallToAction />
    </>
  );
};

export default HomePage;