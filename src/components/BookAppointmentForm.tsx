import React, { useState } from 'react';
import { X } from 'lucide-react';
import emailjs from '@emailjs/browser';

interface BookAppointmentFormProps {
  onClose: () => void;
}

const BookAppointmentForm: React.FC<BookAppointmentFormProps> = ({ onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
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
          subject: 'New Appointment Request',
          message: `New appointment booking request:\n
            Name: ${formData.name}\n
            Email: ${formData.email}\n
            Phone: ${formData.phone}`,
        },
        'CIbJ4OnbDT9wdo9ed'
      );

      setIsSubmitted(true);
      setTimeout(() => {
        onClose();
      }, 3000);
    } catch (error) {
      console.error('Error sending email:', error);
      alert('Failed to send appointment request. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

    return (
        <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[9999]'>
            <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4 relative z-[10000]">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold text-primary-500">Book an Appointment</h2>
                    <button onClick={onClose} className='text-gray-500 hover:text-gray-700'>
                        <X className='w-6 h-6' />
                    </button>
                </div>

                {isSubmitted ? (
          <div className="text-center py-8">
            <h3 className="text-lg font-semibold text-green-600 mb-2">Thank you for booking the appointment!</h3>
            <p className="text-gray-600">We will get back to you soon.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                Full Name*
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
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
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                Phone Number*
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-primary-500 text-white py-2 px-4 rounded-md hover:bg-primary-600 transition-colors disabled:opacity-50"
              disabled={isLoading}
            >
              {isLoading ? 'Sending...' : 'Book Appointment'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default BookAppointmentForm;