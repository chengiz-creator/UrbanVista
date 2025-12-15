import React from 'react';
import SectionTitle from '../components/SectionTitle';
import { Calendar, Clock, Search, Tag } from 'lucide-react';

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string;
  slug: string;
  tags: string[];
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "Investing in Luxury Real Estate in India: The Ultimate Guide for 2025",
    excerpt: "Learn how to identify promising luxury properties and what factors to consider before investing in high-end real estate markets in India.",
    date: "June 15, 2025",
    readTime: "5 min read",
    image: "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=600",
    slug: "luxury-real-estate-guide-2025",
    tags: ["Investment", "Luxury", "Market Trends"]
  },
  {
    id: 2,
    title: "How Infrastructure Development is Transforming Mysuru's Real Estate Market",
    excerpt: "Discover how new infrastructure projects are creating investment opportunities and transforming previously overlooked neighborhoods in Mysuru.",
    date: "May 28, 2025",
    readTime: "4 min read",
    image: "https://images.pexels.com/photos/2422588/pexels-photo-2422588.jpeg?auto=compress&cs=tinysrgb&w=600",
    slug: "infrastructure-development-Mysuru",
    tags: ["Mysuru", "Infrastructure", "Growth"]
  },
  {
    id: 3,
    title: "The Rise of Smart Homes: Technology Trends Shaping Real Estate",
    excerpt: "Explore how smart home technology is revolutionizing residential properties and what features buyers are looking for in 2025.",
    date: "May 14, 2025",
    readTime: "6 min read",
    image: "https://images.pexels.com/photos/3951355/pexels-photo-3951355.jpeg?auto=compress&cs=tinysrgb&w=600",
    slug: "smart-homes-technology-trends",
    tags: ["Technology", "Smart Homes", "Innovation"]
  },
  {
    id: 4,
    title: "Understanding RERA Regulations: A Guide for Property Buyers",
    excerpt: "A comprehensive guide to the Real Estate Regulatory Authority (RERA) regulations and how they protect homebuyers in India.",
    date: "April 22, 2025",
    readTime: "7 min read",
    image: "https://images.pexels.com/photos/2662116/pexels-photo-2662116.jpeg?auto=compress&cs=tinysrgb&w=600",
    slug: "rera-regulations-guide",
    tags: ["Legal", "RERA", "Buyer Protection"]
  },
  {
    id: 5,
    title: "Top 5 Emerging Real Estate Markets in India for 2025",
    excerpt: "Discover the up-and-coming real estate markets in India that offer strong investment potential and growth opportunities.",
    date: "April 10, 2025",
    readTime: "5 min read",
    image: "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=600",
    slug: "emerging-real-estate-markets-india",
    tags: ["Investment", "Emerging Markets", "Growth"]
  },
  {
    id: 6,
    title: "Sustainable Living: Eco-Friendly Features in Modern Properties",
    excerpt: "Learn about the latest eco-friendly features being incorporated into modern properties and how they benefit both residents and the environment.",
    date: "March 28, 2025",
    readTime: "6 min read",
    image: "https://images.pexels.com/photos/1643384/pexels-photo-1643384.jpeg?auto=compress&cs=tinysrgb&w=600",
    slug: "sustainable-living-eco-friendly-features",
    tags: ["Sustainability", "Eco-Friendly", "Green Living"]
  }
];

const categories = [
  "Investment",
  "Market Trends",
  "Legal",
  "Technology",
  "Sustainability",
  "Guides"
];

const BlogPage: React.FC = () => {
  return (
    <div>
      <div className="bg-primary-500 py-16 text-white">
        <div className="container mx-auto px-4">
          <SectionTitle 
            heading="OUR BLOG" 
            light={true} 
          />
          <p className="text-center max-w-3xl mx-auto text-lg">
            Stay updated with the latest insights, trends, and news in real estate
          </p>
        </div>
      </div>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {blogPosts.map((post) => (
                  <div key={post.id} className="bg-white rounded-lg overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 group">
                    <div className="relative h-60 overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    
                    <div className="p-6">
                      <div className="flex items-center text-gray-500 mb-3 space-x-4">
                        <div className="flex items-center">
                          <Calendar size={16} className="mr-1" />
                          <span className="text-sm">{post.date}</span>
                        </div>
                        <div className="flex items-center">
                          <Clock size={16} className="mr-1" />
                          <span className="text-sm">{post.readTime}</span>
                        </div>
                      </div>
                      
                      <h3 className="text-xl font-semibold text-primary-500 mb-3 group-hover:text-secondary-500 transition-colors duration-300">
                        {post.title}
                      </h3>
                      
                      <p className="text-gray-600 mb-4">
                        {post.excerpt}
                      </p>
                      
                      <div className="flex flex-wrap gap-2 mb-4">
                        {post.tags.map((tag, index) => (
                          <span
                            key={index}
                            className="inline-block px-3 py-1 bg-primary-50 text-primary-500 text-xs font-medium rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      
                      <a
                        // href={`/blog/${post.slug}`}
                        href={`/blog/`}
                        className="inline-flex items-center text-primary-500 font-medium group-hover:text-secondary-500 transition-colors duration-300"
                      >
                        Read More
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="ml-2 h-4 w-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M14 5l7 7m0 0l-7 7m7-7H3"
                          />
                        </svg>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-12 flex justify-center">
                <nav className="inline-flex rounded-md shadow-sm">
                  <a
                    href="#"
                    className="py-2 px-4 border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50"
                  >
                    Previous
                  </a>
                  <a
                    href="#"
                    className="py-2 px-4 border-t border-b border-gray-300 bg-white text-sm font-medium text-primary-500 hover:bg-primary-50"
                  >
                    1
                  </a>
                  <a
                    href="#"
                    className="py-2 px-4 border-t border-b border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50"
                  >
                    2
                  </a>
                  <a
                    href="#"
                    className="py-2 px-4 border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50"
                  >
                    Next
                  </a>
                </nav>
              </div>
            </div>
            
            <div className="lg:col-span-1">
              <div className="bg-white p-6 rounded-lg shadow-card mb-8">
                <h3 className="text-xl font-semibold text-primary-500 mb-4">Search</h3>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="text"
                    placeholder="Search articles..."
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-300"
                  />
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-card mb-8">
                <h3 className="text-xl font-semibold text-primary-500 mb-4">Categories</h3>
                <ul className="space-y-2">
                  {categories.map((category, index) => (
                    <li key={index}>
                      <a
                        href="#"
                        className="flex items-center text-gray-700 hover:text-secondary-500 transition-colors"
                      >
                        <Tag size={16} className="mr-2" />
                        {category}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-card mb-8">
                <h3 className="text-xl font-semibold text-primary-500 mb-4">Recent Posts</h3>
                <div className="space-y-4">
                  {blogPosts.slice(0, 3).map((post) => (
                    <div key={post.id} className="flex items-start">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-16 h-16 object-cover rounded-md mr-3 flex-shrink-0"
                      />
                      <div>
                        <h4 className="font-medium text-gray-800 hover:text-secondary-500 transition-colors line-clamp-2">
                          <a href={`/blog/${post.slug}`}>{post.title}</a>
                        </h4>
                        <p className="text-sm text-gray-500">{post.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-card">
                <h3 className="text-xl font-semibold text-primary-500 mb-4">Subscribe</h3>
                <p className="text-gray-600 mb-4">
                  Subscribe to our newsletter to receive the latest updates and insights.
                </p>
                <form className="space-y-4">
                  <input
                    type="email"
                    placeholder="Your Email Address"
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-300"
                    required
                  />
                  <button
                    type="submit"
                    className="w-full bg-primary-500 text-white py-3 px-4 rounded-md font-medium hover:bg-primary-600 transition duration-300"
                  >
                    Subscribe
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogPage;