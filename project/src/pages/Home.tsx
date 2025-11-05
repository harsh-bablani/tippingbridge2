import { ArrowRight, Shield, Award, Globe, Users, CheckCircle2 } from 'lucide-react';

interface HomeProps {
  onNavigate: (path: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const services = [
    {
      title: 'Property Management',
      description: 'Comprehensive property solutions from rent collection to tenant management',
      path: '/property-management',
      gradient: 'from-amber-600 to-orange-700'
    },
    {
      title: 'Serviced Apartments',
      description: 'Luxurious fully-furnished accommodations for short and long stays',
      path: '/serviced-apartments',
      gradient: 'from-blue-600 to-cyan-700'
    },
    {
      title: 'Elderly Care',
      description: 'Compassionate healthcare and daily assistance for your loved ones',
      path: '/elderly-care',
      gradient: 'from-emerald-600 to-teal-700'
    },
    {
      title: 'Investments & Insurance',
      description: 'Expert wealth advisory and comprehensive insurance solutions',
      path: '/investments',
      gradient: 'from-violet-600 to-purple-700'
    },
    {
      title: 'Legal & Documentation',
      description: 'Professional assistance with certificates, forms, and legal matters',
      path: '/legal',
      gradient: 'from-rose-600 to-pink-700'
    },
    {
      title: 'Additional Services',
      description: 'Healthcare coordination, event planning, and specialized assistance',
      path: '/services',
      gradient: 'from-slate-600 to-gray-700'
    }
  ];

  const values = [
    { icon: Shield, title: 'Integrity', description: 'Absolute honesty and ethical standards' },
    { icon: Award, title: 'Excellence', description: 'Superior quality in every service' },
    { icon: Globe, title: 'Global Reach', description: '20+ cities across India' },
    { icon: Users, title: 'Dedicated Support', description: '24/7 assistance for NRIs' }
  ];

  return (
    <div className="min-h-screen">
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-20 left-20 w-72 h-72 bg-red-600 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
            <div className="absolute bottom-20 right-20 w-72 h-72 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-700"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-600 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-1000"></div>
          </div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Your Trusted Bridge to
            <span className="block bg-gradient-to-r from-red-500 via-amber-500 to-red-600 bg-clip-text text-transparent">
              Seamless NRI Services
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 mb-12 leading-relaxed max-w-3xl mx-auto">
            From property management to elderly care, investments to legal documentation —
            we deliver excellence across every aspect of your life in India.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('/about')}
              className="px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 text-white font-semibold rounded-lg hover:from-red-700 hover:to-red-800 transition-all duration-200 shadow-2xl hover:shadow-red-500/50 flex items-center justify-center gap-2 group"
            >
              Explore Our Services
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => onNavigate('/contact')}
              className="px-8 py-4 bg-white/10 backdrop-blur-lg text-white font-semibold rounded-lg hover:bg-white/20 transition-all duration-200 border border-white/20"
            >
              Contact Us
            </button>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white rounded-full"></div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Comprehensive NRI Solutions
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Excellence delivered across every service category, designed exclusively for discerning NRI clients
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                onClick={() => onNavigate(service.path)}
                className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer border border-slate-200 hover:border-transparent"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                <div className="relative p-8">
                  <h3 className="text-2xl font-bold text-slate-900 group-hover:text-white transition-colors mb-3">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 group-hover:text-white/90 transition-colors mb-6">
                    {service.description}
                  </p>
                  <div className="flex items-center text-red-600 group-hover:text-white font-medium transition-colors">
                    Learn More
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Why NRIs Trust Tipping Bridge
              </h2>
              <p className="text-xl text-slate-300 mb-8 leading-relaxed">
                We understand the unique challenges faced by Non-Resident Indians. Our mission is to provide
                seamless, trustworthy, and premium services that make managing your affairs in India effortless.
              </p>
              <div className="space-y-4">
                {[
                  'Transparent pricing with no hidden fees',
                  'Vetted professionals across all service categories',
                  'Quick response times and fast-track execution',
                  '24/7 support via phone, email, and WhatsApp'
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
                    <span className="text-slate-300 text-lg">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300"
                >
                  <value.icon className="w-12 h-12 text-red-500 mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2">{value.title}</h3>
                  <p className="text-slate-300">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Ready to Experience Premium NRI Services?
          </h2>
          <p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto">
            Join thousands of satisfied NRI clients who trust Tipping Bridge for their India-related needs
          </p>
          <button
            onClick={() => onNavigate('/contact')}
            className="px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 text-white font-semibold rounded-lg hover:from-red-700 hover:to-red-800 transition-all duration-200 shadow-2xl hover:shadow-red-500/50 text-lg"
          >
            Get Started Today
          </button>
        </div>
      </section>
    </div>
  );
}
