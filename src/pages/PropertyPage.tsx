import React, { useState } from 'react';
import SectionTitle from '../components/SectionTitle';
import PropertyCard from '../components/PropertyCard';
import { Search, ListPlus as Adjust, ChevronDown } from 'lucide-react';

// Sample property data
const properties = [
  // {
  //   id: 1,
  //   image: 'https://images.pexels.com/photos/5997996/pexels-photo-5997996.jpeg?auto=compress&cs=tinysrgb&w=800',
  //   title: 'Green Valley',
  //   location: 'North Mysuru',
  //   price: '₹12L onwards',
  //   area: '1200-2400 sq.ft',
  //   category: 'residential'
  // },
  // {
  //   id: 2,
  //   image: 'https://images.pexels.com/photos/2581922/pexels-photo-2581922.jpeg?auto=compress&cs=tinysrgb&w=800',
  //   title: 'Serene Lake View',
  //   location: 'East Mysuru',
  //   price: '₹15L onwards',
  //   area: '1500-3000 sq.ft',
  //   category: 'residential'
  // },
  // {
  //   id: 3,
  //   image: 'https://images.pexels.com/photos/2079234/pexels-photo-2079234.jpeg?auto=compress&cs=tinysrgb&w=800',
  //   title: 'Royal Enclave',
  //   location: 'South Mysuru',
  //   price: '₹18L onwards',
  //   area: '1800-3600 sq.ft',
  //   category: 'residential'
  // },
  // {
  //   id: 4,
  //   image: 'https://images.pexels.com/photos/1642125/pexels-photo-1642125.jpeg?auto=compress&cs=tinysrgb&w=800',
  //   title: 'Urban Heights',
  //   location: 'Central Mysuru',
  //   price: '₹20L onwards',
  //   area: '2000-4000 sq.ft',
  //   category: 'commercial'
  // },
  // {
  //   id: 5,
  //   image: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=800',
  //   title: 'Sunshine Gardens',
  //   location: 'West Mysuru',
  //   price: '₹14L onwards',
  //   area: '1300-2600 sq.ft',
  //   category: 'residential'
  // },
  // {
  //   id: 6,
  //   image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800',
  //   title: 'Business Square',
  //   location: 'Electronic City',
  //   price: '₹25L onwards',
  //   area: '2500-5000 sq.ft',
  //   category: 'commercial'
  // },
  {
    id: 1,
    image: 'https://images.pexels.com/photos/5997996/pexels-photo-5997996.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Mysore Layout',
    location: 'Mysore',
    price: 'Starting from ₹2000/sq.ft',
    area: 'Various sizes available',
    category: 'residential'
  },
  {
    id: 2,
    image: 'https://images.pexels.com/photos/2581922/pexels-photo-2581922.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Abhinava Layout',
    location: 'Bannur Road',
    price: 'Starting from ₹4000/sq.ft',
    area: 'Premium plots',
    category: 'residential'
  },
  {
    id: 3,
    image: 'https://images.pexels.com/photos/2079234/pexels-photo-2079234.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Mysore Layout / TVS Factory',
    location: 'Mysore Industrial Area',
    price: 'Starting from ₹2000/sq.ft',
    area: 'Commercial & Residential',
    category: 'commercial'
  },
  {
    id: 4,
    image: 'https://images.pexels.com/photos/1642125/pexels-photo-1642125.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Devappa Garden 💬',
    location: 'Bannur Road',
    price: 'Starting from ₹2700/sq.ft',
    area: 'Gated community',
    category: 'residential'
  },
  {
    id: 5,
    image: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Vinayas Groups DTCP Layout',
    location: 'T Narsipura Road',
    price: 'Starting from ₹2800/sq.ft',
    area: 'DTCP Approved',
    category: 'residential'
  }
];

const PropertyPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');

  const filteredProperties = properties.filter((property) => {
    const matchesSearch = property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          property.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === 'all' || property.category === selectedCategory;
    
    const matchesLocation = selectedLocation === 'all' || property.location.includes(selectedLocation);
    
    return matchesSearch && matchesCategory && matchesLocation;
  });

  return (
    <div>
      <div className="bg-primary-500 py-16 text-white">
        <div className="container mx-auto px-4">
          <SectionTitle 
            heading="OUR PROPERTIES" 
            light={true} 
          />
          <p className="text-center max-w-3xl mx-auto text-lg">
            Discover our premium selection of properties in prime locations
          </p>
        </div>
      </div>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="bg-white p-6 rounded-lg shadow-md mb-10">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Search properties..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-300"
                />
              </div>
              
              <div className="relative">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md appearance-none focus:outline-none focus:ring-2 focus:ring-primary-300"
                >
                  <option value="all">All Categories</option>
                  <option value="residential">Residential</option>
                  <option value="commercial">Commercial</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" size={18} />
              </div>
              
              <div className="relative">
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md appearance-none focus:outline-none focus:ring-2 focus:ring-primary-300"
                >
                  <option value="all">All Locations</option>
                  <option value="North">North Mysuru</option>
                  <option value="South">South Mysuru</option>
                  <option value="East">East Mysuru</option>
                  <option value="West">West Mysuru</option>
                  <option value="Central">Central Mysuru</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" size={18} />
              </div>
              
              <button className="bg-primary-500 text-white py-3 px-6 rounded-md font-medium hover:bg-primary-600 transition duration-300 flex items-center justify-center">
                <Adjust className="mr-2" size={18} />
                Filter Results
              </button>
            </div>
          </div>
          
          {filteredProperties.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProperties.map((property) => (
                <PropertyCard
                  key={property.id}
                  image={property.image}
                  title={property.title}
                  location={property.location}
                  price={property.price}
                  area={property.area}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <h3 className="text-xl font-semibold text-gray-700 mb-2">No properties found</h3>
              <p className="text-gray-500">Try adjusting your search criteria</p>
            </div>
          )}
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <SectionTitle 
            heading="INTERESTED IN OUR PROPERTIES?" 
            subheading="Schedule a site visit or request more information" 
          />
          
          <div className="max-w-3xl mx-auto mt-10 bg-white p-8 rounded-lg shadow-card">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name*
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-300"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address*
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-300"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number*
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    required
                    className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-300"
                  />
                </div>
                
                <div>
                  <label htmlFor="property" className="block text-sm font-medium text-gray-700 mb-1">
                    Interested In*
                  </label>
                  <select
                    id="property"
                    required
                    className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-300"
                  >
                    <option value="">Select a property</option>
                    {properties.map((property) => (
                      <option key={property.id} value={property.title}>
                        {property.title}
                      </option>
                    ))}
                    <option value="multiple">Multiple Properties</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                  Message (Optional)
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-300"
                  placeholder="Any specific requirements or questions?"
                ></textarea>
              </div>
              
              <div className="flex items-start">
                <input
                  type="checkbox"
                  id="siteVisit"
                  className="mt-1 h-4 w-4 text-primary-500"
                />
                <label htmlFor="siteVisit" className="ml-2 text-sm text-gray-700">
                  I would like to schedule a site visit
                </label>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  type="submit"
                  className="px-6 py-3 bg-primary-500 text-white font-semibold rounded-md hover:bg-primary-600 transition duration-300 flex-1"
                >
                  Submit Inquiry
                </button>
                
                <button
                  type="button"
                  className="px-6 py-3 bg-white border border-primary-500 text-primary-500 font-semibold rounded-md hover:bg-primary-50 transition duration-300 flex-1"
                >
                  Call Sales Team
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PropertyPage;