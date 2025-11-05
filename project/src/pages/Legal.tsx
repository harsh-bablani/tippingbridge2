import { FileText, Scale, Stamp, CheckCircle, CreditCard, ScrollText, FileCheck, Building2 } from 'lucide-react';

export default function Legal() {
  const services = [
    'Birth Certificate',
    'Syllabus Copy',
    'Marriage Certificate',
    'Changes and Non-Availability of Birth Certificate',
    'Hidden Wealth Facilitation',
    'Degree Certificate',
    'Death Certificate',
    'PAN Card Application and Submission',
    'Document Procurement',
    'Marksheet / Transcription',
    'Reference Letters',
    'Attending to IT Notice Tax Authority Visits',
    'Life Insurance / General Insurance and Mediclaim Claim Follow-ups',
    'Loan Syndicate Follow-up',
    'Arranging Lawyers Opinion and Legal Matter Experts Advice',
    'Financial Taxation and Legal Advice',
    'Filing IT Returns',
    'Legalisation / Notarisation / Attestation of Documents Court Visits'
  ];

  const categories = [
    {
      icon: FileText,
      title: 'Certificates & Documents',
      description: 'Birth, marriage, death certificates and educational documents',
      items: [
        'Birth Certificate',
        'Marriage Certificate',
        'Death Certificate',
        'Degree Certificate',
        'Marksheet / Transcription',
        'Syllabus Copy'
      ],
      gradient: 'from-blue-600 to-cyan-700'
    },
    {
      icon: CreditCard,
      title: 'Identity & Cards',
      description: 'PAN Card, Aadhar, and other identification documents',
      items: [
        'PAN Card Application',
        'Aadhar Card Services',
        'Voter ID Assistance',
        'Senior Citizen Card',
        'Document Verification'
      ],
      gradient: 'from-violet-600 to-purple-700'
    },
    {
      icon: Scale,
      title: 'Legal Services',
      description: 'Expert legal advice and court representation',
      items: [
        'Legal Matter Expert Advice',
        'Lawyer Opinion Arrangement',
        'Court Visit Representation',
        'Document Legalisation',
        'Notarisation Services'
      ],
      gradient: 'from-rose-600 to-pink-700'
    },
    {
      icon: Building2,
      title: 'Tax & Financial',
      description: 'Comprehensive tax filing and financial documentation',
      items: [
        'IT Returns Filing',
        'IT Notice Attendance',
        'Financial Taxation Advice',
        'Tax Authority Coordination',
        'Financial Documentation'
      ],
      gradient: 'from-amber-600 to-orange-700'
    },
    {
      icon: Stamp,
      title: 'Attestation Services',
      description: 'Document attestation, notarisation, and legalisation',
      items: [
        'Document Attestation',
        'Notarisation Services',
        'Apostille Assistance',
        'Embassy Coordination',
        'Court Document Legalisation'
      ],
      gradient: 'from-emerald-600 to-teal-700'
    },
    {
      icon: ScrollText,
      title: 'Insurance & Claims',
      description: 'Insurance claim follow-ups and coordination',
      items: [
        'Life Insurance Claims',
        'General Insurance Follow-ups',
        'Mediclaim Assistance',
        'Claim Documentation',
        'Insurance Coordination'
      ],
      gradient: 'from-indigo-600 to-blue-700'
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      <section className="relative py-24 bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-96 h-96 bg-indigo-600 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-700"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-lg px-6 py-3 rounded-full mb-6 border border-white/20">
            <FileCheck className="w-5 h-5 text-blue-400" />
            <span className="text-white font-medium">Professional Legal & Documentation Services</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Legal & Documentation
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Comprehensive assistance with certificates, legal matters, tax filing,
            and all your documentation needs in India
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Complete Documentation Solutions
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              From birth certificates to tax returns, we handle every aspect of
              legal documentation with expertise and efficiency
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((category, index) => (
              <div
                key={index}
                className="group bg-gradient-to-br from-slate-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-200 hover:border-transparent relative overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                <div className="relative z-10">
                  <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${category.gradient} mb-6`}>
                    <category.icon className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 group-hover:text-white transition-colors mb-3">
                    {category.title}
                  </h3>
                  <p className="text-slate-600 group-hover:text-white/90 transition-colors mb-6">
                    {category.description}
                  </p>
                  <div className="space-y-2">
                    {category.items.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-600 group-hover:bg-white mt-2 flex-shrink-0 transition-colors"></div>
                        <span className="text-slate-700 group-hover:text-white/90 transition-colors text-sm">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                Why Choose Our Legal Services?
              </h2>
              <p className="text-xl text-slate-700 mb-8 leading-relaxed">
                Legal and financial paperwork can be overwhelming, especially when managing
                from abroad. Our expert team makes the process seamless, accurate, and stress-free.
              </p>
              <div className="space-y-6">
                {[
                  {
                    title: 'Expert Guidance',
                    description: 'Experienced professionals handling all documentation requirements'
                  },
                  {
                    title: 'Complete Confidentiality',
                    description: 'Your sensitive documents are handled with utmost security'
                  },
                  {
                    title: 'Fast Processing',
                    description: 'Quick turnaround times without compromising accuracy'
                  },
                  {
                    title: 'End-to-End Support',
                    description: 'From document collection to final submission and delivery'
                  }
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center">
                      <CheckCircle className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 mb-1">{item.title}</h3>
                      <p className="text-slate-600">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-2xl border border-slate-200">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">
                Complete Service List
              </h3>
              <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
                {services.map((service, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg hover:bg-blue-50 transition-colors"
                  >
                    <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-700">{service}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
              <div className="text-4xl font-bold text-white mb-2">100%</div>
              <div className="text-slate-300">Accuracy Guaranteed</div>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
              <div className="text-4xl font-bold text-white mb-2">24-48h</div>
              <div className="text-slate-300">Average Processing Time</div>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
              <div className="text-4xl font-bold text-white mb-2">18+</div>
              <div className="text-slate-300">Documentation Services</div>
            </div>
          </div>

          <div className="text-center mt-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Simplify Your Paperwork
            </h2>
            <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto">
              Let our experts handle the complexity while you focus on what matters most
            </p>
            <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-indigo-800 transition-all duration-200 shadow-2xl hover:shadow-blue-500/50 text-lg">
              Get Documentation Support
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
