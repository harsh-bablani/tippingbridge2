import { Stethoscope, PartyPopper, Building2, MapPin, Phone, Clock } from 'lucide-react';

export default function AdditionalServices() {
  const services = [
    {
      icon: Stethoscope,
      title: 'Doctor & Hospitalization Assistance',
      description: 'Complete healthcare coordination in India',
      features: [
        'Doctor appointment scheduling across specialties',
        'Specialist consultation coordination',
        'Hospital admission and discharge support',
        'Medical record management and sharing',
        'Emergency hospitalization assistance',
        'Post-operative care coordination',
        'Medicine procurement and delivery',
        'Health check-up package arrangements'
      ],
      gradient: 'from-emerald-600 to-teal-700',
      tagline: 'Your Healthcare Partner in India'
    },
    {
      icon: PartyPopper,
      title: 'Small Events & Family Gatherings',
      description: 'Seamless event planning from abroad',
      features: [
        'Venue selection and booking',
        'Catering services coordination',
        'Decoration and setup management',
        'Transportation and accommodation arrangements',
        'Guest coordination and logistics',
        'Photography and videography services',
        'Cultural and religious ceremony planning',
        'Birthday, anniversary, and family celebrations'
      ],
      gradient: 'from-rose-600 to-pink-700',
      tagline: 'Celebrate Without Stress'
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      <section className="relative py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-96 h-96 bg-teal-600 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-rose-600 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-700"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Additional Services
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Specialized assistance for healthcare coordination and memorable celebrations
            — making your life easier from anywhere in the world
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-32">
            {services.map((service, index) => (
              <div
                key={index}
                className={`flex flex-col lg:flex-row gap-16 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className="flex-1">
                  <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${service.gradient} mb-6`}>
                    <service.icon className="w-14 h-14 text-white" />
                  </div>
                  <div className="inline-flex px-4 py-2 bg-slate-100 rounded-full mb-4">
                    <span className="text-slate-700 font-medium text-sm">
                      {service.tagline}
                    </span>
                  </div>
                  <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
                    {service.title}
                  </h2>
                  <p className="text-xl text-slate-600 mb-8 leading-relaxed">
                    {service.description}
                  </p>

                  {index === 0 && (
                    <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-8 border border-emerald-200">
                      <h3 className="text-2xl font-bold text-slate-900 mb-4">
                        Why Healthcare Assistance Matters
                      </h3>
                      <p className="text-slate-700 leading-relaxed mb-4">
                        Managing healthcare needs in India from abroad can be challenging.
                        Our dedicated team eliminates the stress by coordinating every aspect
                        of medical care — from booking appointments to hospital stays.
                      </p>
                      <p className="text-slate-700 leading-relaxed">
                        We work with trusted healthcare providers across India, ensuring your
                        loved ones receive timely, quality medical attention while keeping
                        you fully informed throughout the process.
                      </p>
                    </div>
                  )}

                  {index === 1 && (
                    <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl p-8 border border-rose-200">
                      <h3 className="text-2xl font-bold text-slate-900 mb-4">
                        Planning from Abroad Made Easy
                      </h3>
                      <p className="text-slate-700 leading-relaxed mb-4">
                        Want to host a family gathering or small celebration in India but not
                        sure where to begin? We handle every detail — from venue selection to
                        catering and décor — so you can enjoy the celebration worry-free.
                      </p>
                      <p className="text-slate-700 leading-relaxed">
                        Our experienced event specialists manage vendor coordination, logistics,
                        and on-ground execution with complete transparency, ensuring your event
                        is memorable, beautiful, and stress-free.
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex-1">
                  <div className="bg-gradient-to-br from-slate-50 to-white rounded-2xl p-10 shadow-2xl border border-slate-200">
                    <h3 className="text-2xl font-bold text-slate-900 mb-8">
                      Our Services Include
                    </h3>
                    <div className="space-y-4">
                      {service.features.map((feature, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow"
                        >
                          <div className={`flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br ${service.gradient} flex items-center justify-center`}>
                            <span className="text-white text-xs font-bold">{idx + 1}</span>
                          </div>
                          <span className="text-slate-700 text-lg">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
              <Phone className="w-12 h-12 text-emerald-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">
                24/7 Availability
              </h3>
              <p className="text-slate-300">
                Round-the-clock support for urgent healthcare needs and emergency assistance
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
              <MapPin className="w-12 h-12 text-blue-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">
                Nationwide Coverage
              </h3>
              <p className="text-slate-300">
                Services available across 20+ cities with trusted local partners
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
              <Clock className="w-12 h-12 text-rose-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">
                Quick Response
              </h3>
              <p className="text-slate-300">
                Fast coordination and execution for time-sensitive requirements
              </p>
            </div>
          </div>

          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Need Specialized Assistance?
            </h2>
            <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto">
              Whether it's healthcare coordination or event planning, we're here to help
              make your experience seamless and stress-free
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-700 text-white font-semibold rounded-lg hover:from-emerald-700 hover:to-teal-800 transition-all duration-200 shadow-2xl hover:shadow-emerald-500/50 text-lg">
                Healthcare Support
              </button>
              <button className="px-8 py-4 bg-gradient-to-r from-rose-600 to-pink-700 text-white font-semibold rounded-lg hover:from-rose-700 hover:to-pink-800 transition-all duration-200 shadow-2xl hover:shadow-rose-500/50 text-lg">
                Event Planning
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
