import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { navigationItems } from '../types/navigation';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export default function Header({ currentPath, onNavigate }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-slate-900/95 backdrop-blur-lg shadow-xl'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div
            className="flex items-center cursor-pointer"
            onClick={() => onNavigate('/')}
          >
            <img
              src="/tippinglogo.jpg"
              alt="Tipping Bridge"
              className="h-12 w-auto"
            />
          </div>

          <nav className="hidden lg:flex items-center space-x-1">
            {navigationItems.map((item) => (
              <div
                key={item.path}
                className="relative group"
                onMouseEnter={() =>
                  item.children && setOpenDropdown(item.name)
                }
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  onClick={() => onNavigate(item.path)}
                  className={`px-4 py-2 text-sm font-medium transition-all duration-200 flex items-center gap-1 ${
                    currentPath === item.path
                      ? 'text-red-500'
                      : 'text-white hover:text-red-400'
                  }`}
                >
                  {item.name}
                  {item.children && (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>

                {item.children && openDropdown === item.name && (
                  <div className="absolute top-full left-0 mt-2 w-64 bg-slate-800 rounded-lg shadow-2xl py-2 border border-slate-700">
                    {item.children.map((child) => (
                      <button
                        key={child.path}
                        onClick={() => onNavigate(child.path)}
                        className="block w-full text-left px-4 py-2 text-sm text-white hover:bg-slate-700 hover:text-red-400 transition-colors"
                      >
                        {child.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <button
            onClick={() => onNavigate('/contact')}
            className="hidden lg:block px-6 py-2.5 bg-gradient-to-r from-red-600 to-red-700 text-white font-medium rounded-lg hover:from-red-700 hover:to-red-800 transition-all duration-200 shadow-lg hover:shadow-red-500/50"
          >
            Contact Us
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-white p-2"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-900 border-t border-slate-800">
          <div className="px-4 py-4 space-y-2">
            {navigationItems.map((item) => (
              <div key={item.path}>
                <button
                  onClick={() => {
                    onNavigate(item.path);
                    setMobileMenuOpen(false);
                  }}
                  className="block w-full text-left px-4 py-3 text-white hover:bg-slate-800 rounded-lg transition-colors"
                >
                  {item.name}
                </button>
              </div>
            ))}
            <button
              onClick={() => {
                onNavigate('/contact');
                setMobileMenuOpen(false);
              }}
              className="block w-full px-4 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white font-medium rounded-lg hover:from-red-700 hover:to-red-800 transition-all"
            >
              Contact Us
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
