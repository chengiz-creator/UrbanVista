import React from 'react';
import { Calendar, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionTitle from './SectionTitle';

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string;
  slug: string;
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "Investing in Luxury Real Estate in India: The Ultimate Guide for 2025",
    excerpt: "Learn how to identify promising luxury properties and what factors to consider before investing in high-end real estate markets in India.",
    date: "June 15, 2025",
    readTime: "5 min read",
    image: "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=600",
    slug: "luxury-real-estate-guide-2025"
  },
  {
    id: 2,
    title: "How Infrastructure Development is Transforming Mysuru's Real Estate Market",
    excerpt: "Discover how new infrastructure projects are creating investment opportunities and transforming previously overlooked neighborhoods in Mysuru.",
    date: "May 28, 2025",
    readTime: "4 min read",
    image: "https://images.pexels.com/photos/2422588/pexels-photo-2422588.jpeg?auto=compress&cs=tinysrgb&w=600",
    slug: "infrastructure-development-mysuru"
  }
];

const BlogSection: React.FC = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <SectionTitle
          heading="LATEST BLOGS"
          subheading="Stay updated with market insights and investment tips"
        />
        
        <div className="grid md:grid-cols-2 gap-8 mt-10">
          {blogPosts.map((post) => (
            <div key={post.id} className="bg-white rounded-lg overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 group">
              <div className="relative h-60 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-primary-500 text-white px-3 py-1 text-sm font-medium rounded-full">
                  {post.date}
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center text-gray-500 mb-3">
                  <Clock size={16} className="mr-1" />
                  <span className="text-sm">{post.readTime}</span>
                </div>
                
                <h3 className="text-xl font-semibold text-primary-500 mb-3 group-hover:text-secondary-500 transition-colors duration-300">
                  {post.title}
                </h3>
                
                <p className="text-gray-600 mb-4">
                  {post.excerpt}
                </p>
                
                <Link
                  to={`/blog/${post.slug}`}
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
                </Link>
              </div>
            </div>
          ))}
        </div>
        
        <div className="flex justify-center mt-10">
          <Link
            to="/blog"
            className="px-6 py-3 bg-primary-500 text-white font-medium rounded-md hover:bg-primary-600 transition duration-300"
          >
            View All Articles
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;