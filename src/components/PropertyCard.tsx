import React from 'react';
import { MapPin, Ruler } from 'lucide-react';
import { Link } from 'react-router-dom';

interface PropertyCardProps {
  image: string;
  title: string;
  location: string;
  price: string;
  area: string;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ image, title, location, price, area }) => {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-card hover:shadow-card-hover transition-shadow duration-300 group">
      <div className="relative overflow-hidden h-56">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 right-4 bg-secondary-500 text-white px-3 py-1 text-sm font-semibold rounded-full">
          {price}
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-xl font-semibold text-primary-500 mb-1 group-hover:text-secondary-500 transition-colors duration-300">
          {title}
        </h3>
        <div className="flex items-center text-gray-500 mb-3">
          <MapPin size={16} className="mr-1" />
          <span className="text-sm">{location}</span>
        </div>
        <div className="flex items-center text-gray-700">
          <Ruler size={16} className="mr-1" />
          <span className="text-sm">{area}</span>
        </div>
        <Link to="/properties" className="block">
          <button className="mt-4 w-full py-2 bg-primary-500 text-white text-sm font-medium rounded hover:bg-primary-600 transition duration-300">
            View Details
          </button>
        </Link>
      </div>
    </div>
  );
};

export default PropertyCard;