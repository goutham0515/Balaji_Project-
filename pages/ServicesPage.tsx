import React from 'react';
import { Home, BookOpen, Globe, FileText, Wifi, Users, Calculator, Briefcase, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const allServices = [
  {
    icon: <FileText className="h-10 w-10" />,
    title: "MeeSeva & Online Gov Services",
    desc: "Your trusted center for all government related services. We ensure your applications are filed correctly and on time.",
    features: ["Birth, Death & Caste Certificates", "Adangal & Land Records", "Utility Bill Payments"]
  },
  {
    icon: <Wifi className="h-10 w-10" />,
    title: "Internet & Digital Services",
    desc: "High-speed browsing and digital assistance for all your online needs. We help non-tech savvy users navigate the web.",
    features: ["Online Job Applications", "Scanning & Printing", "Exam Results & Hall Tickets"]
  },
  {
    icon: <Home className="h-10 w-10" />,
    title: "Real Estate & Construction",
    desc: "Expert support for property deals and construction. We handle buying, selling, renting, and complete documentation.",
    features: ["Buying, Selling & Rental Support", "Construction Coordination", "Planning, Approvals & Documentation"]
  },
  {
    icon: <BookOpen className="h-10 w-10" />,
    title: "Bookstore & Stationery",
    desc: "A wide collection of educational books and essential stationery for students and offices.",
    features: ["School & College Textbooks", "Office Stationery", "Competitive Exam Materials"]
  },
  {
    icon: <Briefcase className="h-10 w-10" />,
    title: "Business Consultancy",
    desc: "One place for personal, local, and business services. We manage everything from start to finish.",
    features: ["All service coordination", "Personal, local & business assistance", "Registration, documents & follow-ups"]
  },
  {
    icon: <Calculator className="h-10 w-10" />,
    title: "Financial & Tax Support",
    desc: "Assistance with basic financial planning and tax-related form filings to keep your records straight.",
    features: ["PAN Card Services", "Income Tax Returns", "Investment Documentation"]
  },
];

const ServicesPage: React.FC = () => {
  return (
    <div className="pt-20">
      {/* Header */}
      <div className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">Our Services</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Hassle-free, transparent, and trusted services for all your daily needs.
          </p>
        </div>
      </div>

      {/* List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {allServices.map((s, idx) => (
            <div key={idx} className="bg-white border border-slate-200 rounded-xl p-8 hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="text-primary-600 mb-6 bg-primary-50 p-4 rounded-lg w-fit">
                {s.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{s.title}</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                {s.desc}
              </p>
              <ul className="space-y-2 mb-8">
                {s.features.map((f, i) => (
                  <li key={i} className="flex items-center text-sm text-slate-700">
                    <Zap className="h-4 w-4 text-accent-500 mr-2" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="text-primary-600 font-semibold hover:text-primary-800 text-sm uppercase tracking-wide">
                Contact Us &rarr;
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Why Us / Methodology replacement */}
      <div className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
             <div>
               <h2 className="text-3xl font-serif font-bold text-slate-900 mb-6">The Balaji Promise</h2>
               <p className="text-slate-600 mb-6 text-lg">
                 For over 20 years, we have built our reputation on trust. We understand that paperwork, property deals, and business compliance can be stressful.
               </p>
               <p className="text-slate-600 mb-8 text-lg">
                 Our goal is to make these processes simple for you. When you walk into our center or call us, you get personal attention and honest advice.
               </p>
               <Link to="/contact" className="inline-flex items-center bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors">
                 Book a 1-to-1 Session
               </Link>
             </div>
             <div>
               <img src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=800" alt="Consultation" className="rounded-xl shadow-2xl" />
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;