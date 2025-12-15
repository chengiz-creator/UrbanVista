import React, { useState } from 'react';
import { Mail, Phone, User } from 'lucide-react';
import emailjs from '@emailjs/browser';

interface FormData {
  name: string;
  email: string;
  phone: string;
  agreement: boolean;
}

const InquiryForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    agreement: false,
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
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
          to_name: 'Admin',
          subject: 'New Quick Inquiry',
          message: `New inquiry request:\n
            Name: ${formData.name}\n
            Email: ${formData.email}\n
            Phone: ${formData.phone}`,
        },
        'CIbJ4OnbDT9wdo9ed'
      );

      alert('Thank you for your inquiry! We will contact you soon.');
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        agreement: false,
      });
    } catch (error) {
      console.error('Error sending email:', error);
      alert('Failed to send inquiry. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white/60 rounded-lg shadow-lg p-4 max-w-sm">
      <h3 className="text-lg font-bold text-primary-500 mb-3">Quick Enquiry</h3>
      
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="relative">
          <User className="absolute left-2 top-2.5 text-primary-300" size={16} />
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter Name"
            pattern="^[a-zA-Z][a-zA-Z\s]+$"
            title="Enter only characters"
            required
            className="w-full pl-8 pr-3 py-2 bg-white/90 border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-300 text-sm"
          />
        </div>
        
        <div className="relative">
          <Mail className="absolute left-2 top-2.5 text-primary-300" size={16} />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter Email-id (Optional)"
            pattern="[a-zA-Z0-9._\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,4}"
            className="w-full pl-8 pr-3 py-2 bg-white/90 border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-300 text-sm"
          />
        </div>
        
        <div className="relative">
          <Phone className="absolute left-2 top-2.5 text-primary-300" size={16} />
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter Mobile Number"
            pattern="[6789][0-9]{9}"
            maxLength={10}
            required
            className="w-full pl-8 pr-3 py-2 bg-white/90 border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-300 text-sm"
          />
        </div>
        
        <div className="flex items-start">
          <input
            type="checkbox"
            name="agreement"
            id="agreement"
            checked={formData.agreement}
            onChange={handleChange}
            required
            className="mt-1 h-3 w-3 text-primary-500"
          />
          <label htmlFor="agreement" className="ml-2 text-xs text-gray-700">
            I agree to receive a callback / email / messages for more updates
          </label>
        </div>
        
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-primary-500 text-white py-2 px-4 rounded-md font-medium hover:bg-primary-600 transition duration-300 text-sm disabled:opacity-50"
        >
          {isLoading ? 'Sending...' : 'Submit'}
        </button>
      </form>
    </div>
  );
};

export default InquiryForm;