import { DollarSign, Key, Home, Wrench, Users, TrendingUp, CheckCircle2 } from 'lucide-react';

export default function PropertyManagement() {
  const services = [
    {
      id: 'rent',
      icon: DollarSign,
      title: 'Rent Collection & Deposit',
      description: 'Stress-free rent management with timely collection and same-day deposits',
      features: [
        'Monthly rent collection with instant bank deposits',
        'Scanned cheques and deposit slips for tax records',
        'Property tax payments on your behalf',
        'Lease renewal reminders and coordination',
        'Rent escalations and security deposit management',
        'TDS deductions handled seamlessly',
        'Periodic property inspections',
        'Tenant dispute resolution'
      ],
      gradient: 'from-emerald-600 to-teal-700'
    },
    {
      id: 'possession',
      icon: Key,
      title: 'Possession Assistance',
      description: 'Expert legal support for seamless property possession',
      features: [
        'Comprehensive property detail gathering',
        'Outstanding dues verification and management',
        'Stamp duty and legal documentation handling',
        'Complete possession formalities coordination',
        'Final document delivery (sale deed, possession letter)',
        'Registry, mutation, and encumbrance clearance',
        'Builder and society coordination',
        'Real-time updates throughout the process'
      ],
      gradient: 'from-blue-600 to-cyan-700'
    },
    {
      id: 'keys',
      icon: Home,
      title: 'Keys & Property Management',
      description: 'Secure custody and smart access control for your property',
      features: [
        'Biometric-safe storage with controlled access logs',
        'Coordinated property visits with prior approval',
        'On-demand photos and videos within 48 hours',
        'Dedicated support for instant updates',
        'Emergency handling and immediate response',
        'Secure key handover protocols',
        'Property access management system',
        'Digital access tracking and reporting'
      ],
      gradient: 'from-violet-600 to-purple-700'
    },
    {
      id: 'maintenance',
      icon: Wrench,
      title: 'Property Maintenance',
      description: 'Proactive upkeep to keep your property pristine',
      features: [
        '200-point inspection checklist',
        'Comprehensive repair reports with photos',
        'Handpicked and vetted vendors',
        'Supervised execution of all repairs',
        'Plumbing and electrical fixes',
        'Painting and pest control services',
        'Cost-efficient professional oversight',
        'Final repair summary and documentation'
      ],
      gradient: 'from-amber-600 to-orange-700'
    },
    {
      id: 'tenancy',
      icon: Users,
      title: 'Tenancy Management',
      description: 'Professional landlord-tenant relationship management',
      features: [
        'Tenant onboarding and background verification',
        'Agreement drafting and legal compliance',
        'Eviction coordination with legal support',
        'Rent collection and expense tracking',
        'Monthly property condition checks',
        'Tenant compliance monitoring',
        'Complete check-in/check-out documentation',
        'Inventory management and photo records'
      ],
      gradient: 'from-rose-600 to-pink-700'
    },
    {
      id: 'marketing',
      icon: TrendingUp,
      title: 'Property Marketing',
      description: 'Premium marketing to fill vacancies faster',
      features: [
        'Professional photoshoots and 4K video walkthroughs',
        'Branded brochures and marketing materials',
        'SEO-optimized digital listings',
        'Targeted ads on social media platforms',
        'Listings on 99acres, MagicBricks, and Google',
        'Luxury mailers to corporate HRs',
        'Dedicated property microsite',
        'Strategic tenant attraction campaigns'
      ],
      gradient: 'from-indigo-600 to-blue-700'
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      <section className="relative py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-600 rounded-full mix-blend-multiply filter blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Property Management Services
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Comprehensive property solutions designed for NRIs who demand excellence,
            transparency, and peace of mind
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => (
              <div
                key={service.id}
                id={service.id}
                className={`flex flex-col lg:flex-row gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className="flex-1">
                  <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${service.gradient} mb-6`}>
                    <service.icon className="w-12 h-12 text-white" />
                  </div>
                  <h2 className="text-4xl font-bold text-slate-900 mb-4">
                    {service.title}
                  </h2>
                  <p className="text-xl text-slate-600 mb-6">
                    {service.description}
                  </p>
                  <div className="inline-flex px-6 py-3 bg-slate-100 rounded-full">
                    <span className="text-slate-700 font-medium">
                      Premium Service for NRI Landlords
                    </span>
                  </div>
                </div>

                <div className="flex-1">
                  <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-8 shadow-xl border border-slate-200">
                    <h3 className="text-2xl font-bold text-slate-900 mb-6">
                      What We Deliver
                    </h3>
                    <div className="space-y-4">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <CheckCircle2 className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-0.5" />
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Your Property, Our Priority
          </h2>
          <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto">
            Experience hassle-free property management with dedicated professionals
            who understand the unique needs of NRI property owners
          </p>
          <button className="px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 text-white font-semibold rounded-lg hover:from-red-700 hover:to-red-800 transition-all duration-200 shadow-2xl hover:shadow-red-500/50 text-lg">
            Get Started Today
          </button>
        </div>
      </section>
    </div>
  );
}
