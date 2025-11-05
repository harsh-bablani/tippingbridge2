import { Shield, TrendingUp, Home as HomeIcon, Heart, Car, Users, Building, LineChart } from 'lucide-react';

export default function Investments() {
  const insuranceServices = [
    {
      icon: Heart,
      title: 'Term Life Insurance',
      description: 'Pure life cover with competitive rates for NRIs',
      benefits: [
        'Essential protection for earning members with dependents',
        'Lower premiums when purchased at younger age',
        'Fixed pricing throughout 30-40 year policy tenure',
        'Higher sum assured at lower cost',
        'Exclusively negotiated rates for NRI clients'
      ],
      gradient: 'from-red-600 to-rose-700'
    },
    {
      icon: Car,
      title: 'Motor & Auto Insurance',
      description: 'Comprehensive vehicle protection with on-road assistance',
      benefits: [
        'Coverage against theft, fire, and accident damage',
        'Third-party liability for property and injury',
        'Personal accident cover for drivers',
        'On-road assistance: repairs, towing, tyre change',
        'Lockout assistance and emergency fuel delivery'
      ],
      gradient: 'from-blue-600 to-cyan-700'
    },
    {
      icon: Shield,
      title: 'Health Insurance',
      description: 'Tailor-made health coverage for you and your family',
      benefits: [
        'Financial stability during medical emergencies',
        'Protection against rising healthcare costs',
        'Shields savings from erosion',
        'Comprehensive coverage options',
        'Negotiated rates from trusted insurers'
      ],
      gradient: 'from-emerald-600 to-teal-700'
    },
    {
      icon: HomeIcon,
      title: 'Home Insurance',
      description: 'Complete property protection and peace of mind',
      benefits: [
        'Protection against floods, fire, and earthquakes',
        'Financial compensation based on reconstruction value',
        'Long-term security for your home investment',
        'Most reliable and cost-effective policies',
        'Coverage for belongings and fixtures'
      ],
      gradient: 'from-amber-600 to-orange-700'
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      <section className="relative py-24 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-violet-600 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-700"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Investments & Insurance
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Comprehensive financial solutions with expert guidance, competitive rates,
            and complete regulatory compliance
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-50 px-6 py-3 rounded-full mb-6">
              <Shield className="w-5 h-5 text-blue-600" />
              <span className="text-blue-900 font-medium">IRDA Compliant Services</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Insurance Services
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Specially negotiated rates with leading insurance companies, offered in full
              compliance with IRDA Act 1999
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {insuranceServices.map((service, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-200"
              >
                <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${service.gradient} mb-6`}>
                  <service.icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-slate-600 mb-6 text-lg">
                  {service.description}
                </p>
                <div className="space-y-3">
                  {service.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2 flex-shrink-0"></div>
                      <span className="text-slate-700">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-blue-50 to-violet-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white px-6 py-3 rounded-full mb-6 shadow-sm">
                <TrendingUp className="w-5 h-5 text-violet-600" />
                <span className="text-slate-900 font-medium">Wealth Advisory</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                Mutual Funds & Wealth Management
              </h2>
              <p className="text-xl text-slate-700 mb-8 leading-relaxed">
                Unbiased, goal-based financial guidance to help you build long-term wealth
                through Direct Mutual Funds, Stocks, ETFs, Bonds, and diversified portfolios
              </p>
              <div className="space-y-4">
                {[
                  'Comprehensive financial planning tailored to your goals',
                  'Emotionally grounded investing through market volatility',
                  'Strategic portfolio balance across asset classes',
                  'Continuous performance tracking and rebalancing',
                  'Expert, personalized investment guidance',
                  'Review and optimization of existing investments'
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <LineChart className="w-6 h-6 text-violet-600 flex-shrink-0 mt-1" />
                    <span className="text-slate-700 text-lg">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-2xl border border-slate-200">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">
                Our Wealth Advisory Approach
              </h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-violet-100 flex items-center justify-center">
                    <span className="text-violet-600 font-bold">1</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">Goal Assessment</h4>
                    <p className="text-slate-600">Understanding your financial objectives and risk appetite</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-violet-100 flex items-center justify-center">
                    <span className="text-violet-600 font-bold">2</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">Portfolio Design</h4>
                    <p className="text-slate-600">Strategic asset allocation for optimal returns</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-violet-100 flex items-center justify-center">
                    <span className="text-violet-600 font-bold">3</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">Execution & Monitoring</h4>
                    <p className="text-slate-600">Regular tracking and timely rebalancing</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-violet-100 flex items-center justify-center">
                    <span className="text-violet-600 font-bold">4</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-1">Ongoing Optimization</h4>
                    <p className="text-slate-600">Continuous improvement for wealth creation</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="bg-gradient-to-br from-amber-600 to-orange-700 rounded-2xl p-8 shadow-2xl text-white">
              <Building className="w-16 h-16 text-white mb-6" />
              <h2 className="text-3xl font-bold mb-4">
                Real Estate Advisory
              </h2>
              <p className="text-white/90 text-lg mb-6 leading-relaxed">
                India's property market is booming with 12-15% CAGR expected growth.
                Make informed investment decisions with our expert guidance.
              </p>
              <div className="space-y-3">
                {[
                  'Deep market knowledge across Indian cities',
                  'Government development plan insights',
                  'Transparent, unbiased property advisory',
                  'End-to-end support including due diligence',
                  'Property negotiation and formalities handling'
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-white mt-2 flex-shrink-0"></div>
                    <span className="text-white/90">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                Strategic Property Investment
              </h2>
              <p className="text-xl text-slate-700 mb-8 leading-relaxed">
                Real estate remains a trusted investment for Indians, especially as the
                nation emerges as a global economic powerhouse. Invest smartly with
                expert guidance on residential and commercial properties.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 shadow-lg border border-slate-200">
                  <div className="text-3xl font-bold text-amber-600 mb-2">12-15%</div>
                  <div className="text-slate-700">Expected CAGR Growth</div>
                </div>
                <div className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 shadow-lg border border-slate-200">
                  <div className="text-3xl font-bold text-amber-600 mb-2">20+</div>
                  <div className="text-slate-700">Cities Covered</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Invest Smart, Grow Steady
          </h2>
          <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto">
            Let our experts guide you through insurance, mutual funds, and real estate
            investments with transparency and proven strategies
          </p>
          <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-violet-700 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-violet-800 transition-all duration-200 shadow-2xl hover:shadow-blue-500/50 text-lg">
            Schedule Consultation
          </button>
        </div>
      </section>
    </div>
  );
}
