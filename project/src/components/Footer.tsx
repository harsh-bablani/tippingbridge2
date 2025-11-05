import { Mail, Phone, MapPin } from 'lucide-react';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const serviceAreas = [
    'Delhi', 'Gurgaon', 'Manesar', 'Noida', 'Ghaziabad',
    'Meerut', 'Faridabad', 'Palwal', 'Chandigarh', 'Amritsar',
    'Ludhiana', 'Jaipur', 'Jodhpur', 'Udaipur', 'Lucknow',
    'Kanpur', 'Allahabad', 'Kolkata', 'Mumbai', 'Pune'
  ];

  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-12">
          <div>
            <img
              src="/tippinglogo.jpg"
              alt="Tipping Bridge"
              className="h-14 sm:h-16 w-auto mb-4 sm:mb-6"
            />
            <p className="text-slate-400 leading-relaxed text-sm sm:text-base">
              Your trusted partner for comprehensive NRI services across India. Excellence, integrity, and reliability in every interaction.
            </p>
          </div>

          <div>
            <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-red-500">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onNavigate('/about')}
                  className="text-sm sm:text-base text-slate-400 hover:text-white transition-colors text-left"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/property-management')}
                  className="text-sm sm:text-base text-slate-400 hover:text-white transition-colors text-left"
                >
                  Property Management
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/elderly-care')}
                  className="text-sm sm:text-base text-slate-400 hover:text-white transition-colors text-left"
                >
                  Elderly Care
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/investments')}
                  className="text-sm sm:text-base text-slate-400 hover:text-white transition-colors text-left"
                >
                  Investments & Insurance
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-red-500">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
                <div className="min-w-0 flex-1">
                  <a 
                    href="tel:+9173036676000"
                    className="text-sm sm:text-base text-slate-400 hover:text-white transition-colors break-all"
                  >
                    +91 73036676000
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
                <div className="min-w-0 flex-1">
                  <a 
                    href="mailto:info@tippingbridge.com"
                    className="text-sm sm:text-base text-slate-400 hover:text-white transition-colors break-all"
                  >
                    info@tippingbridge.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm sm:text-base text-slate-400 leading-relaxed break-words">
                    Plot No- 1791, Sector 52, Gurgaon, Haryana. Pin - 122002
                  </p>
                </div>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-red-500">Service Areas</h3>
            <div className="flex flex-wrap gap-2">
              {serviceAreas.slice(0, 8).map((city) => (
                <span
                  key={city}
                  className="px-2 py-1 bg-slate-800 text-slate-400 text-xs sm:text-xs rounded"
                >
                  {city}
                </span>
              ))}
              <span className="px-2 py-1 bg-red-600 text-white text-xs sm:text-xs rounded font-medium">
                +12 more
              </span>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-8 sm:mt-12 pt-6 sm:pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-xs sm:text-sm text-center md:text-left">
            © {new Date().getFullYear()} Tipping Bridge. All rights reserved.
          </p>
          <div className="flex gap-4 sm:gap-6 flex-wrap justify-center md:justify-end">
            <button className="text-slate-400 hover:text-white text-xs sm:text-sm transition-colors">
              Privacy Policy
            </button>
            <button className="text-slate-400 hover:text-white text-xs sm:text-sm transition-colors">
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
