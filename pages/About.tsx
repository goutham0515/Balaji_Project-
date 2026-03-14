import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <div className="pt-20">
      <div className="relative bg-slate-900 py-24">
         <div className="absolute inset-0 overflow-hidden">
           <img src="https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=1920" alt="Team" className="w-full h-full object-cover opacity-20" />
         </div>
         <div className="relative max-w-7xl mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">About Us</h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              20+ Years of Service. Countless satisfied customers.
            </p>
         </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-20">
         <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Journey</h2>
         <p className="text-slate-600 text-lg mb-6 leading-relaxed">
           Balaji Communication and Services started with a simple vision: to provide accessible, high-quality essential services to our local community. What began as a communication center has grown into a multi-faceted service hub under one roof.
         </p>
         <p className="text-slate-600 text-lg mb-6 leading-relaxed">
           With over two decades of experience, we have deep roots in the community. We have helped thousands of individuals with their government documentation, guided families in real estate investments, and supported students with educational resources.
         </p>
         
         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
            <div className="bg-primary-50 p-8 rounded-xl">
               <h3 className="text-xl font-bold text-primary-900 mb-4">Local Expertise</h3>
               <p className="text-slate-700">
                 We understand the local landscape better than anyone. From municipal processes to local property values, our insights save you time and money.
               </p>
            </div>
            <div className="bg-slate-50 p-8 rounded-xl">
               <h3 className="text-xl font-bold text-slate-900 mb-4">Personal Attention</h3>
               <p className="text-slate-700">
                 We don't believe in "one size fits all". We take the time to listen to your specific requirements and offer tailored solutions.
               </p>
            </div>
         </div>

         <div className="bg-white border-l-4 border-primary-600 p-8 shadow-sm">
            <p className="text-xl italic text-slate-700 mb-6">
              "Our mission is to be the most reliable service provider in the region, offering transparency, affordability, and excellence in everything we do."
            </p>
            <div>
              <p className="font-bold text-slate-900 text-lg">Potti Srinivasulu</p>
              <p className="text-slate-500 font-medium">Founder</p>
            </div>
         </div>
      </div>
    </div>
  );
};

export default AboutPage;