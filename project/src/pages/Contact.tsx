import { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Format the message for WhatsApp
    const whatsappMessage = `*New Contact Form Query*\n\n` +
      `*Name:* ${formData.name}\n` +
      `*Email:* ${formData.email}\n` +
      `*Phone:* ${formData.phone}\n` +
      `*Service Interest:* ${formData.service || 'Not specified'}\n` +
      `*Message:*\n${formData.message}`;
    
    // Encode the message for URL
    const encodedMessage = encodeURIComponent(whatsappMessage);
    
    // WhatsApp number: +91 73036676000 (remove spaces and + for the URL)
    const whatsappNumber = '9173036676000';
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    // Open WhatsApp in a new window/tab
    window.open(whatsappUrl, '_blank');
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      message: ''
    });
  };

  const phoneNumber = '+91 73036676000';
  const email = 'info@tippingbridge.com';
  const address = 'Plot No- 1791, Sector 52, Gurgaon, Haryana. Pin - 122002';

  return (
    <div className="min-h-screen pt-20">
      <section className="relative py-16 sm:py-20 md:py-24 bg-gradient-to-br from-slate-900 via-red-900 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-96 h-96 bg-red-600 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-700"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 sm:mb-6">
            Get in Touch
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-red-100 max-w-3xl mx-auto leading-relaxed px-2">
            Let us know how we can help you. Our team is ready to assist with all your NRI needs
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16">
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4 sm:mb-6">
                Contact Information
              </h2>
              <p className="text-lg sm:text-xl text-slate-600 mb-8 sm:mb-12 leading-relaxed">
                Reach out to us through any of these channels. We're available 24/7 to
                answer your questions and provide support.
              </p>

              <div className="space-y-6 sm:space-y-8">
                <div className="flex items-start gap-4 sm:gap-6">
                  <div className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-700 flex items-center justify-center">
                    <Phone className="w-5 h-5 sm:w-7 sm:h-7 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">Mobile</h3>
                    <a 
                      href={`tel:${phoneNumber.replace(/\s+/g, '')}`}
                      className="text-slate-600 hover:text-blue-600 transition-colors break-all"
                    >
                      {phoneNumber}
                    </a>
                    <p className="text-slate-500 text-sm mt-1">Available 24/7</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 sm:gap-6">
                  <div className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br from-red-600 to-rose-700 flex items-center justify-center">
                    <Mail className="w-5 h-5 sm:w-7 sm:h-7 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">Email</h3>
                    <a 
                      href={`mailto:${email}`}
                      className="text-slate-600 hover:text-red-600 transition-colors break-all"
                    >
                      {email}
                    </a>
                    <p className="text-slate-500 text-sm mt-1">Response within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 sm:gap-6">
                  <div className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 flex items-center justify-center">
                    <MapPin className="w-5 h-5 sm:w-7 sm:h-7 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">Address</h3>
                    <p className="text-slate-600 leading-relaxed break-words">{address}</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 sm:mt-12 bg-gradient-to-br from-blue-50 to-slate-50 rounded-2xl p-6 sm:p-8 border border-blue-200">
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-4">
                  Why Choose Tipping Bridge?
                </h3>
                <div className="space-y-3">
                  {[
                    '24/7 dedicated support team',
                    'Fast response and execution',
                    'Transparent pricing, no hidden fees',
                    'Trusted by thousands of NRIs'
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-blue-600 flex-shrink-0"></div>
                      <span className="text-slate-700 text-sm sm:text-base">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2 bg-gradient-to-br from-slate-50 to-white rounded-2xl p-6 sm:p-8 shadow-2xl border border-slate-200">
              <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-6">
                Send Us a Message
              </h3>
              <p className="text-sm text-slate-600 mb-6">
                Fill out the form below and we'll redirect you to WhatsApp to send your message.
              </p>
              <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-slate-700 mb-2">
                    Service Interest
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none bg-white"
                  >
                    <option value="">Select a service</option>
                    <option value="Property Management">Property Management</option>
                    <option value="Serviced Apartments">Serviced Apartments</option>
                    <option value="Elderly Care">Elderly Care</option>
                    <option value="Investments & Insurance">Investments & Insurance</option>
                    <option value="Legal & Documentation">Legal & Documentation</option>
                    <option value="Additional Services">Additional Services</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none outline-none"
                    placeholder="Tell us about your requirements..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-gradient-to-r from-red-600 to-blue-700 text-white font-semibold rounded-lg hover:from-red-700 hover:to-blue-800 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 text-base sm:text-lg"
                >
                  Send via WhatsApp
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
