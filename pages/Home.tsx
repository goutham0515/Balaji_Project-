import React from 'react';
import Hero from '../components/Hero';
import { Home, BookOpen, Globe, FileText, ArrowRight, CheckCircle, Clock, Heart, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    icon: <FileText className="h-8 w-8 text-primary-600" />,
    title: "MeeSeva & Online Services",
    desc: "One-stop solution for all government certificates, applications, and online form filling."
  },
  {
    icon: <Home className="h-8 w-8 text-primary-600" />,
    title: "Real Estate & Construction",
    desc: "Professional support for buying, selling, renting, and construction coordination."
  },
  {
    icon: <BookOpen className="h-8 w-8 text-primary-600" />,
    title: "Bookstore & Stationery",
    desc: "Quality educational materials, books, and office stationery supplies for students and professionals."
  },
  {
    icon: <Users className="h-8 w-8 text-primary-600" />,
    title: "Consultancy",
    desc: "Professional advice for business setups, education, and navigating complex administrative processes."
  }
];

const features = [
  {
    icon: <Clock className="h-6 w-6 text-white" />,
    title: "Time-Saving Process",
    desc: "We handle the paperwork so you don't have to wait in lines."
  },
  {
    icon: <CheckCircle className="h-6 w-6 text-white" />,
    title: "Transparent Pricing",
    desc: "Affordable rates with no hidden charges. You know exactly what you pay for."
  },
  {
    icon: <Heart className="h-6 w-6 text-white" />,
    title: "Personal Attention",
    desc: "Every customer gets dedicated 1-to-1 support for their specific needs."
  },
  {
    icon: <Globe className="h-6 w-6 text-white" />,
    title: "Local Expertise",
    desc: "Deep understanding of local government and business processes."
  }
];

const HomePage: React.FC = () => {
  return (
    <div>
      <Hero />
      
      {/* Introduction */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-primary-600 font-semibold tracking-wider uppercase mb-4">Trusted Since 2000s</h3>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-8 max-w-3xl mx-auto">
            Your Local Partner for Every Need
          </h2>
          <p className="text-lg text-slate-600 max-w-4xl mx-auto leading-relaxed">
            At <strong>Balaji Communication and Services</strong>, founded by <strong>Potti Srinivasulu</strong>, we believe in making life easier. Whether you need an important government certificate, looking to buy land, or need supplies for your office, we are here to help with over 20 years of experience.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-serif font-bold text-slate-900">Our Services</h2>
              <div className="h-1 w-20 bg-primary-600 mt-4"></div>
            </div>
            <Link to="/services" className="hidden md:flex items-center text-primary-700 font-semibold hover:text-primary-900">
              View All Services <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((s, idx) => (
              <div key={idx} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl transition-shadow border border-slate-100 group">
                <div className="mb-6 p-4 bg-primary-50 rounded-lg w-fit group-hover:bg-primary-600 group-hover:text-white transition-colors">
                  {React.cloneElement(s.icon as React.ReactElement, { className: "h-8 w-8 text-primary-600 group-hover:text-white transition-colors" })}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{s.title}</h3>
                <p className="text-slate-600 leading-relaxed mb-6">{s.desc}</p>
                <Link to="/services" className="text-primary-600 font-medium hover:text-primary-800 inline-flex items-center">
                  Learn more <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center md:hidden">
             <Link to="/services" className="inline-flex items-center text-primary-700 font-semibold hover:text-primary-900">
              View All Services <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <h2 className="text-3xl font-serif font-bold mb-12 text-center">Why Customers Trust Us</h2>
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
             {features.map((feat, idx) => (
               <div key={idx} className="bg-slate-800 p-8 rounded-xl border border-slate-700 hover:bg-slate-750 transition-colors">
                 <div className="bg-primary-600 w-12 h-12 rounded-full flex items-center justify-center mb-6">
                   {feat.icon}
                 </div>
                 <h3 className="text-xl font-bold text-white mb-3">{feat.title}</h3>
                 <p className="text-slate-300">{feat.desc}</p>
               </div>
             ))}
           </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
            Need Expert Advice?
          </h2>
          <p className="text-xl text-primary-100 mb-10">
            Contact us for a 1-to-1 session. We provide personal attention to solve your queries efficiently.
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-6">
            <a 
              href="tel:9848651632" 
              className="inline-block bg-white text-primary-900 text-lg font-bold px-10 py-4 rounded-full shadow-xl hover:bg-slate-100 transition-transform hover:scale-105"
            >
              Call: 9848651632
            </a>
            <a 
              href="mailto:pottisrinivasulu113@gmail.com" 
              className="inline-block bg-primary-800 text-white text-lg font-bold px-10 py-4 rounded-full shadow-xl hover:bg-primary-900 transition-transform hover:scale-105"
            >
              Email Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;