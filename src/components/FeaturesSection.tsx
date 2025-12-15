import React from 'react';
import SectionTitle from './SectionTitle';
import { Shield, Clock, Award, Users, Map, UserCheck } from 'lucide-react';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-card hover:shadow-card-hover transition-shadow duration-300 text-center group">
      <div className="inline-flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-primary-50 rounded-full text-primary-500 group-hover:bg-primary-500 group-hover:text-white transition-colors duration-300">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-primary-500 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};

const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: <Shield size={32} />,
      title: "Trusted Partner",
      description: "Your reliable partner in real estate investment for over two decades."
    },
    {
      icon: <Clock size={32} />,
      title: "25+ Years Experience",
      description: "Bringing over 25 years of expertise and market knowledge."
    },
    {
      icon: <Award size={32} />,
      title: "Legally Approved",
      description: "All our projects come with complete legal clearance and approvals."
    },
    {
      icon: <Users size={32} />,
      title: "30,000+ Happy Customers",
      description: "Join our community of satisfied investors and homeowners."
    },
    {
      icon: <Map size={32} />,
      title: "50+ Premium Layouts",
      description: "Diverse portfolio of premium real estate layouts across prime locations."
    },
    {
      icon: <UserCheck size={32} />,
      title: "Expert Team",
      description: "Supported by professionals dedicated to your investment success."
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <SectionTitle
          heading="WHY INVEST WITH URBANVISTAA"
          subheading="Discover the advantages of partnering with us"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;