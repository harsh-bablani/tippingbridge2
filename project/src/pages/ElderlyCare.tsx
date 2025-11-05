import { Heart, Stethoscope, FileText, Smartphone, Calendar, Camera, Sparkles, Activity } from 'lucide-react';

export default function ElderlyCare() {
  const services = [
    {
      icon: Stethoscope,
      title: 'Health & Fitness',
      description: 'Comprehensive medical care and wellness support',
      features: [
        'Tele-consultations and home doctor visits',
        'Sample collection and medicine delivery',
        'Nurse and medical attendant support',
        'Hospitalization and emergency assistance',
        'Medical equipment rental and physiotherapy',
        'Dietician consultations and meal plans',
        'Fitness coaches and wellness tracking',
        'Post-surgical care coordination'
      ],
      gradient: 'from-emerald-600 to-teal-700'
    },
    {
      icon: FileText,
      title: 'Filing & Forms',
      description: 'Simplified paperwork and documentation assistance',
      features: [
        'Income tax return filing',
        'Banking documentation support',
        'Aadhar Card and Voter ID assistance',
        'Senior Citizen Card applications',
        'Legal form submissions',
        'Document verification services',
        'Pension and benefits paperwork',
        'Complete confidentiality assured'
      ],
      gradient: 'from-blue-600 to-cyan-700'
    },
    {
      icon: Smartphone,
      title: 'Technology & Troubleshooting',
      description: 'Bridging the digital gap with patient guidance',
      features: [
        'Virtual meeting setup (Zoom, Google Meet)',
        'Social media and app tutorials',
        'WhatsApp, Facebook, Netflix guidance',
        'Uber, online shopping assistance',
        'Hardware troubleshooting and repairs',
        'Personalized tech training sessions',
        'Online banking support',
        'Video call setup with family'
      ],
      gradient: 'from-violet-600 to-purple-700'
    },
    {
      icon: Calendar,
      title: 'Memories & Milestones',
      description: 'Making every occasion special and memorable',
      features: [
        'Event planning and coordination',
        'Personalized gifting services',
        'Floral arrangements and décor',
        'Home salon and spa services',
        'Family photoshoots and experiences',
        'Religious ceremonies and Pooja services',
        'Movie and theatre bookings',
        'Festival celebration planning'
      ],
      gradient: 'from-rose-600 to-pink-700'
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      <section className="relative py-24 bg-gradient-to-br from-emerald-900 via-teal-900 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-96 h-96 bg-emerald-600 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-teal-600 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-700"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-lg px-6 py-3 rounded-full mb-6 border border-white/20">
            <Heart className="w-5 h-5 text-red-400" />
            <span className="text-white font-medium">Compassionate Care for Your Loved Ones</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Elderly Care Services
          </h1>
          <p className="text-xl md:text-2xl text-emerald-100 max-w-3xl mx-auto leading-relaxed">
            Professional, compassionate support ensuring your parents stay healthy,
            connected, and cared for — right from the comfort of home
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Complete Care Solutions
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              From healthcare coordination to technology assistance, we handle every aspect
              of elderly care with professionalism and empathy
            </p>
          </div>

          <div className="space-y-24">
            {services.map((service, index) => (
              <div
                key={index}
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
                  <p className="text-xl text-slate-600 mb-8">
                    {service.description}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {service.features.map((feature, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2 bg-slate-50 rounded-lg p-3"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-2 flex-shrink-0"></div>
                        <span className="text-slate-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex-1">
                  <div className={`bg-gradient-to-br ${service.gradient} rounded-2xl p-8 shadow-2xl text-white`}>
                    <h3 className="text-2xl font-bold mb-6">
                      Why This Matters
                    </h3>
                    <div className="space-y-4">
                      {index === 0 && (
                        <>
                          <p className="text-white/90 leading-relaxed">
                            Our healthcare team is professionally trained and carefully selected
                            from reputed hospitals and diagnostic centers to ensure top-quality care.
                          </p>
                          <p className="text-white/90 leading-relaxed">
                            We help your parents stay healthy and cared for with timely medical support,
                            keeping you informed and connected every step of the way.
                          </p>
                        </>
                      )}
                      {index === 1 && (
                        <>
                          <p className="text-white/90 leading-relaxed">
                            Legal and financial paperwork can be overwhelming for seniors.
                            Our expert team makes the process seamless and stress-free.
                          </p>
                          <p className="text-white/90 leading-relaxed">
                            From document collection to form submission, we ensure accuracy,
                            confidentiality, and complete peace of mind.
                          </p>
                        </>
                      )}
                      {index === 2 && (
                        <>
                          <p className="text-white/90 leading-relaxed">
                            Technology shouldn't be a barrier — it should connect families.
                            Our team patiently guides seniors through digital essentials.
                          </p>
                          <p className="text-white/90 leading-relaxed">
                            From video calls to app navigation, we empower seniors to embrace
                            technology and stay effortlessly connected with loved ones.
                          </p>
                        </>
                      )}
                      {index === 3 && (
                        <>
                          <p className="text-white/90 leading-relaxed">
                            Every moment deserves to be celebrated. We handle all planning and
                            arrangements so your loved ones can enjoy their special occasions.
                          </p>
                          <p className="text-white/90 leading-relaxed">
                            From festivals to birthdays, we turn every day into a beautiful
                            memory — bringing joy and togetherness right to their doorstep.
                          </p>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-emerald-200">
              <Activity className="w-12 h-12 text-emerald-600 mb-4" />
              <h3 className="text-2xl font-bold text-slate-900 mb-3">
                Professionally Trained
              </h3>
              <p className="text-slate-600 leading-relaxed">
                All team members are carefully selected from reputed institutions
                with verified credentials and experience
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg border border-teal-200">
              <Camera className="w-12 h-12 text-teal-600 mb-4" />
              <h3 className="text-2xl font-bold text-slate-900 mb-3">
                Stay Connected
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Regular updates, photos, and reports keep you informed about
                your loved ones' wellbeing and activities
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg border border-emerald-200">
              <Sparkles className="w-12 h-12 text-rose-600 mb-4" />
              <h3 className="text-2xl font-bold text-slate-900 mb-3">
                Compassionate Care
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Every service is delivered with genuine respect, empathy,
                and attention to individual needs and preferences
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Peace of Mind for You, Care for Them
          </h2>
          <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto">
            Let us take care of your loved ones with the professionalism, compassion,
            and dedication they deserve
          </p>
          <button className="px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-700 text-white font-semibold rounded-lg hover:from-emerald-700 hover:to-teal-800 transition-all duration-200 shadow-2xl hover:shadow-emerald-500/50 text-lg">
            Discuss Care Options
          </button>
        </div>
      </section>
    </div>
  );
}
