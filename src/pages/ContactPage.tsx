import React, { useState } from 'react';
import SectionTitle from '../components/SectionTitle';
import { MapPin, Phone, Mail } from 'lucide-react';
import emailjs from '@emailjs/browser';

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    agreement: false
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await emailjs.send(
        'service_2099cca',
        'template_eah3fyv',
        {
          user_name: formData.name,
          user_email: formData.email,
          user_phone: formData.phone,
          subject: formData.subject,
          message: formData.message,
          to_name: 'Admin',
        },
        'CIbJ4OnbDT9wdo9ed'
      );

      alert('Thank you for your message! We will get back to you soon.');
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        agreement: false
      });
    } catch (error) {
      console.error('Error sending email:', error);
      alert('Failed to send message. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <div className="bg-primary-500 py-16 text-white">
        <div className="container mx-auto px-4">
          <SectionTitle 
            heading="CONTACT US" 
            light={true} 
          />
          <p className="text-center max-w-3xl mx-auto text-lg">
            Get in touch with our expert team for any inquiries or assistance
          </p>
        </div>
      </div>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-card hover:shadow-card-hover transition-all text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-primary-50 rounded-full text-primary-500">
                <Phone size={24} />
              </div>
              <h3 className="text-xl font-semibold text-primary-500 mb-2">Call Us</h3>
              <p className="text-gray-600 mb-2">We're available Mon-Sat, 9am-7pm</p>
              <a href="tel:+917022970299" className="text-lg font-medium text-primary-500 hover:text-secondary-500 transition-colors">
                +91 7022970299
              </a>
              {/* <p className="mt-1">
                <a href="tel:+91 7022970299" className="text-lg font-medium text-primary-500 hover:text-secondary-500 transition-colors">
                    7022970299
                </a>
              </p> */}
            </div>

            <div className="bg-white p-6 rounded-lg shadow-card hover:shadow-card-hover transition-all text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-primary-50 rounded-full text-primary-500">
                <Mail size={24} />
              </div>
              <h3 className="text-xl font-semibold text-primary-500 mb-2">Email Us</h3>
              <p className="text-gray-600 mb-2">We respond within 24 hours</p>
              <a href="mailto:info@urbanvistaa.com" className="text-lg font-medium text-primary-500 hover:text-secondary-500 transition-colors">
                info@urbanvistaa.com
              </a>
              <p className="mt-1">
                <a href="mailto:sales@urbanvistaa.com" className="text-lg font-medium text-primary-500 hover:text-secondary-500 transition-colors">
                  sales@urbanvistaa.com
                </a>
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-card hover:shadow-card-hover transition-all text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-primary-50 rounded-full text-primary-500">
                <MapPin size={24} />
              </div>
              <h3 className="text-xl font-semibold text-primary-500 mb-2">Visit Us</h3>
              <p className="text-gray-600 mb-2">Our corporate office</p>
              <p className="text-lg font-medium text-primary-500">
                59/A, 59/A 1 St Main 5 Th Cross Mysuru, Near, Opposite Annex Non Vegetarian
                <br />Opposite Devi Hotel
                <br />Saraswathipuram-570009
              </p>
            </div>
          </div>

          <div className="mt-16 grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-bold text-primary-500 mb-6 relative pb-3">
                Send Us a Message
                <span className="absolute bottom-0 left-0 w-12 h-1 bg-secondary-500"></span>
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                      Full Name*
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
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
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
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
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-300"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-300"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                    Your Message*
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    required
                    className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-300"
                  ></textarea>
                </div>
                
                <div className="flex items-start">
                  <input
                    type="checkbox"
                    id="agreement"
                    name="agreement"
                    checked={formData.agreement}
                    onChange={handleChange}
                    className="mt-1 h-4 w-4 text-primary-500"
                    required
                  />
                  <label htmlFor="agreement" className="ml-2 text-sm text-gray-700">
                    I agree to receive updates and marketing communications from UrbanVistaa.
                  </label>
                </div>
                
                <button
                  type="submit"
                  disabled={isLoading}
                  className="px-8 py-3 bg-primary-500 text-white font-semibold rounded-md hover:bg-primary-600 transition duration-300 disabled:opacity-50"
                >
                  {isLoading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
            
            <div>
              <h2 className="text-2xl font-bold text-primary-500 mb-6 relative pb-3">
                Our Location
                <span className="absolute bottom-0 left-0 w-12 h-1 bg-secondary-500"></span>
              </h2>
              
              <div className="h-80 bg-gray-200 rounded-lg overflow-hidden mb-6">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7796.434586072305!2d76.6337974!3d12.3011486!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baf7afa97b236af%3A0x1c9663f0f06d249f!2s59%20a%2059%20a%2C%205%2C%201st%20Main%20Rd%2C%20Vijayanagara%203rd%20stage%2C%20Vijay%20Nagar%203rd%20Stage%2C%20Hinkal%2C%20Mysuru%2C%20Karnataka%20570030!5e0!3m2!1sen!2sin!4v1746708107709!5m2!1sen!2sin"
                  className="w-full h-full"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
              
              <div className="bg-primary-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-primary-500 mb-4">Office Hours</h3>
                
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-700">Monday - Friday:</span>
                    <span className="font-medium">9:00 AM - 7:00 PM</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-gray-700">Saturday:</span>
                    <span className="font-medium">9:00 AM - 5:00 PM</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-gray-700">Sunday:</span>
                    <span className="font-medium">10:00 AM - 2:00 PM</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;