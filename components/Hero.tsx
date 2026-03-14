import React from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
  return (
    <div className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1920" 
          alt="Office Services" 
          className="w-full h-full object-cover"
        />
        {/* Gradient Overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/80 to-slate-900/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20">
        <div className="max-w-4xl fade-in-up">
          <h2 className="text-primary-400 font-bold tracking-wider uppercase text-sm mb-4">
            20+ Years of Trusted Experience
          </h2>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight">
            All Services <br /> <span className="text-primary-500">Under One Roof</span>
          </h1>
          <div className="flex flex-wrap gap-2 mb-8 text-lg md:text-xl text-slate-300 font-medium">
            <span className="bg-slate-800/50 px-3 py-1 rounded-full border border-slate-700">Internet</span>
            <span className="hidden sm:inline">•</span>
            <span className="bg-slate-800/50 px-3 py-1 rounded-full border border-slate-700">MeeSeva</span>
            <span className="hidden sm:inline">•</span>
            <span className="bg-slate-800/50 px-3 py-1 rounded-full border border-slate-700">Real Estate & Construction</span>
            <span className="hidden sm:inline">•</span>
            <span className="bg-slate-800/50 px-3 py-1 rounded-full border border-slate-700">Bookstore</span>
            <span className="hidden sm:inline">•</span>
            <span className="bg-slate-800/50 px-3 py-1 rounded-full border border-slate-700">Consultancy</span>
          </div>
          <p className="text-xl text-slate-300 mb-10 max-w-2xl leading-relaxed">
            Time-saving & hassle-free processes with personal attention to every customer. We handle your government, business, and property needs with expertise.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link 
              to="/services" 
              className="inline-flex items-center justify-center px-8 py-4 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-all shadow-lg hover:translate-y-[-2px]"
            >
              View Services
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <a 
              href="tel:9848651632" 
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-slate-900 rounded-lg font-semibold hover:bg-slate-100 transition-all"
            >
              <Phone className="mr-2 h-5 w-5 text-primary-600" />
              Call 9848651632
            </a>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-white rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default Hero;