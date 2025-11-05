import { Target, Eye, Award, Users, Shield, Zap, Heart, CheckCircle2 } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: Shield,
      title: 'Integrity',
      description: 'We maintain absolute honesty, ethical standards, and professionalism in every interaction and transaction. Your trust is our foundation.'
    },
    {
      icon: Heart,
      title: 'Courtesy',
      description: 'Every client is treated with genuine respect, empathy, and compassion. Your comfort and satisfaction matter deeply to us.'
    },
    {
      icon: Zap,
      title: 'Dynamism',
      description: 'We adapt quickly to evolving NRI challenges, regulations, and market changes to stay ahead and serve you better.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Committed to continuous improvement, delivering superior quality service, and setting industry benchmarks for NRI support.'
    }
  ];

  const commitments = [
    'Prompt responses and fast-track execution — we value your time',
    'Transparent pricing with no hidden fees or surprise charges',
    'Only vetted, experienced professionals handling your needs',
    'Quick, reliable delivery with dependable service quality',
    '24/7 support via phone, email, and WhatsApp',
    'Complete confidentiality and data security'
  ];

  const serviceAreas = [
    'Delhi', 'Gurgaon', 'Manesar', 'Noida', 'Ghaziabad',
    'Meerut', 'Faridabad', 'Palwal', 'Chandigarh', 'Amritsar',
    'Ludhiana', 'Jaipur', 'Jodhpur', 'Udaipur', 'Lucknow',
    'Kanpur', 'Allahabad', 'Kolkata', 'Mumbai', 'Pune'
  ];

  return (
    <div className="min-h-screen pt-20">
      <section className="relative py-24 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-red-600 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-700"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            About Tipping Bridge
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Your trusted one-stop solution for all NRI needs in India — delivering professional,
            reliable, and hassle-free services since inception
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            <div>
              <div className="inline-flex items-center gap-2 bg-blue-50 px-6 py-3 rounded-full mb-6">
                <Target className="w-5 h-5 text-blue-600" />
                <span className="text-blue-900 font-medium">Who We Are</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                Making NRI Life Seamless
              </h2>
              <p className="text-xl text-slate-700 leading-relaxed mb-6">
                Tipping Bridge specializes in making life seamless for Non-Resident Indians by
                delivering professional, reliable, and hassle-free services tailored to both
                minor tasks and major requirements.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                From NRI documentation and immigration assistance to everyday personal errands
                and property management — we handle it all. Our goal is to turn every trip
                back home into a true stress-free holiday, fully managed, efficient, and enjoyable.
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-slate-50 rounded-2xl p-12 shadow-xl border border-slate-200">
              <div className="space-y-8">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <Eye className="w-8 h-8 text-blue-600" />
                    <h3 className="text-2xl font-bold text-slate-900">Our Vision</h3>
                  </div>
                  <p className="text-slate-700 leading-relaxed">
                    To emerge as the most trusted NRI service provider in India — a single,
                    dependable platform where NRIs can rely on expert guidance and end-to-end
                    solutions, building lasting confidence and peace of mind.
                  </p>
                </div>

                <div className="h-px bg-slate-300"></div>

                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <Target className="w-8 h-8 text-red-600" />
                    <h3 className="text-2xl font-bold text-slate-900">Our Mission</h3>
                  </div>
                  <p className="text-slate-700 leading-relaxed">
                    To simplify NRI life by offering expert, comprehensive support across
                    documentation, immigration, real estate, financial services, and more —
                    saving valuable time through streamlined processes and dedicated professionals.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              The principles that guide everything we do and every interaction we have
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-200 hover:border-blue-300"
              >
                <div className="inline-flex p-4 rounded-xl bg-gradient-to-br from-blue-600 to-red-600 mb-6">
                  <value.icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-12 text-white">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Our Commitments to You
              </h2>
              <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                These are not just promises — they are the standards we uphold in every service we deliver
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {commitments.map((commitment, index) => (
                <div key={index} className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-red-400 flex-shrink-0 mt-1" />
                  <span className="text-slate-200 text-lg">{commitment}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-white px-6 py-3 rounded-full mb-6 shadow-sm">
              <Users className="w-5 h-5 text-blue-600" />
              <span className="text-slate-900 font-medium">Nationwide Presence</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Serving 20+ Cities Across India
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Our comprehensive network ensures you receive quality service no matter where
              your property or loved ones are located
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {serviceAreas.map((city, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-all duration-200 text-center"
              >
                <span className="text-slate-700 font-medium">{city}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Experience Excellence?
          </h2>
          <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto">
            Join thousands of satisfied NRI clients who trust Tipping Bridge for
            comprehensive, reliable, and professional services across India
          </p>
          <button className="px-8 py-4 bg-gradient-to-r from-red-600 to-blue-700 text-white font-semibold rounded-lg hover:from-red-700 hover:to-blue-800 transition-all duration-200 shadow-2xl hover:shadow-red-500/50 text-lg">
            Contact Us Today
          </button>
        </div>
      </section>
    </div>
  );
}
