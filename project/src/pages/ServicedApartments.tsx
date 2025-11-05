import { Home, Wifi, Utensils, Dumbbell, Clock, MapPin, Shield, Star } from 'lucide-react';

export default function ServicedApartments() {
  const amenities = [
    { icon: Home, title: 'Fully Furnished', description: 'Premium furniture and modern fixtures' },
    { icon: Wifi, title: 'High-Speed WiFi', description: 'Reliable internet connectivity' },
    { icon: Utensils, title: 'Equipped Kitchen', description: 'Complete cooking facilities' },
    { icon: Dumbbell, title: 'Fitness Room', description: 'Stay active during your stay' },
    { icon: Clock, title: 'Flexible Bookings', description: 'Choose your dates freely' },
    { icon: MapPin, title: 'Prime Locations', description: 'Close to essentials and entertainment' },
    { icon: Shield, title: '24/7 Support', description: 'Round-the-clock assistance' },
    { icon: Star, title: 'Premium Quality', description: 'Verified and inspected properties' }
  ];

  const benefits = [
    'Cost-effective packages with special discounts for extended stays',
    'Spacious apartments with separate living, dining, and bedroom areas',
    'Home comforts including laundry facilities and essential utilities',
    'Work-friendly environment with dedicated workspace',
    'Close proximity to grocery stores, shopping, and pharmacies',
    'Privacy and freedom of your own space',
    'Ideal for families, couples, and business travelers',
    'Perfect for relocation, long vacations, or work assignments'
  ];

  return (
    <div className="min-h-screen pt-20">
      <section className="relative py-24 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-600 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-72 h-72 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-700"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Tipping Bridge Homes
          </h1>
          <p className="text-2xl md:text-3xl text-blue-200 mb-4 font-semibold">
            Your Home Away from Home
          </p>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Luxurious fully-furnished serviced apartments in prime locations across India —
            perfect for short stays, extended visits, and everything in between
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Premium Amenities & Comfort
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Every apartment is thoughtfully equipped with modern amenities to ensure
              your stay is comfortable, convenient, and memorable
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {amenities.map((amenity, index) => (
              <div
                key={index}
                className="group bg-gradient-to-br from-slate-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-200 hover:border-blue-300"
              >
                <div className="inline-flex p-4 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-700 mb-4 group-hover:scale-110 transition-transform">
                  <amenity.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  {amenity.title}
                </h3>
                <p className="text-slate-600">
                  {amenity.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                Why Choose Tipping Bridge Homes?
              </h2>
              <p className="text-xl text-slate-700 mb-8 leading-relaxed">
                Whether you're traveling for work, reuniting with family, relocating, or
                planning a long vacation, our serviced apartments offer the perfect blend
                of hotel convenience and home comfort.
              </p>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center mt-1">
                      <span className="text-white text-sm font-bold">{index + 1}</span>
                    </div>
                    <span className="text-slate-700 text-lg">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl p-8 border border-slate-200">
                <div className="space-y-6">
                  <div className="flex items-center justify-between pb-6 border-b border-slate-200">
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900">Premium Suite</h3>
                      <p className="text-slate-600">2 Bedroom Apartment</p>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-blue-600">₹XXXX</div>
                      <div className="text-sm text-slate-600">per night</div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-slate-700">
                      <Home className="w-5 h-5 text-blue-600" />
                      <span>Spacious living and dining area</span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-700">
                      <Utensils className="w-5 h-5 text-blue-600" />
                      <span>Fully equipped modern kitchen</span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-700">
                      <Wifi className="w-5 h-5 text-blue-600" />
                      <span>High-speed WiFi and workspace</span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-700">
                      <MapPin className="w-5 h-5 text-blue-600" />
                      <span>Prime city location</span>
                    </div>
                  </div>

                  <button className="w-full py-4 bg-gradient-to-r from-blue-600 to-cyan-700 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-cyan-800 transition-all duration-200 shadow-lg">
                    Check Availability
                  </button>
                </div>
              </div>

              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-gradient-to-br from-blue-600 to-cyan-700 rounded-2xl -z-10 opacity-20"></div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Create Lasting Memories
          </h2>
          <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto">
            Experience the warmth, privacy, and freedom of your second home with
            Tipping Bridge Serviced Apartments
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-700 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-cyan-800 transition-all duration-200 shadow-2xl hover:shadow-blue-500/50 text-lg">
              Book Your Stay
            </button>
            <button className="px-8 py-4 bg-white/10 backdrop-blur-lg text-white font-semibold rounded-lg hover:bg-white/20 transition-all duration-200 border border-white/20 text-lg">
              View All Properties
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
