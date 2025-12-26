
import React from 'react';
/* Added missing Zap icon to imports */
import { Target, Eye, ShieldCheck, Heart, Zap } from 'lucide-react';
import { BRAND } from '../constants';

const ValueCard = ({ icon: Icon, title, desc }: any) => (
  <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
    <div className="bg-blue-50 w-16 h-16 rounded-2xl flex items-center justify-center text-blue-600 mx-auto mb-6">
      <Icon size={32} />
    </div>
    <h3 className="text-xl font-lexend font-bold text-gray-900 mb-4">{title}</h3>
    <p className="text-gray-600">{desc}</p>
  </div>
);

export const About = () => {
  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero */}
      <section className="relative py-24 bg-gray-900 text-white overflow-hidden">
        <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-10 right-10 w-64 h-64 bg-blue-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 left-10 w-64 h-64 bg-indigo-500 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-5xl lg:text-7xl font-lexend font-extrabold mb-8 tracking-tight">Our Story</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Founded by {BRAND.owner}, MSP IT Solutions was born out of a passion for clean code and efficient business processes. 
          </p>
        </div>
      </section>

      {/* Mission/Vision */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-32">
            <div>
              <h2 className="text-4xl font-lexend font-bold text-gray-900 mb-8">Engineering for Impact</h2>
              <div className="space-y-8">
                <div className="flex space-x-6">
                  <div className="bg-blue-600 text-white p-4 rounded-2xl h-14 w-14 flex items-center justify-center shrink-0">
                    <Target size={24} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-lexend font-bold text-gray-900 mb-2">Our Mission</h3>
                    <p className="text-gray-600 text-lg leading-relaxed">To democratize high-end software engineering for businesses of all sizes, delivering premium solutions that drive tangible growth and efficiency.</p>
                  </div>
                </div>
                <div className="flex space-x-6">
                  <div className="bg-indigo-600 text-white p-4 rounded-2xl h-14 w-14 flex items-center justify-center shrink-0">
                    <Eye size={24} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-lexend font-bold text-gray-900 mb-2">Our Vision</h3>
                    <p className="text-gray-600 text-lg leading-relaxed">To be the most trusted global partner for custom software and IT innovation, setting the standard for quality and professional integrity.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="rounded-3xl overflow-hidden shadow-2xl rotate-1">
              <img src="https://s3-ap-south-1.amazonaws.com/ricedigitals3bucket/AUPortalContent/2020/05/30003209/techblog.jpg" alt="Our Office" className="w-full h-full object-cover" />
            </div>
          </div>

          <h2 className="text-4xl font-lexend font-bold text-gray-900 mb-12 text-center">Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <ValueCard 
              icon={ShieldCheck} 
              title="Integrity" 
              desc="We believe in transparent communication and honest engineering. No fluff, just results." 
            />
            {/* Using Zap icon which is now correctly imported */}
            <ValueCard 
              icon={Zap} 
              title="Innovation" 
              desc="Constantly evolving with the tech landscape to bring you the latest, most efficient tools." 
            />
            <ValueCard 
              icon={Heart} 
              title="Passion" 
              desc="We love what we build. This passion translates into attention to detail in every line of code." 
            />
            <ValueCard 
              icon={Target} 
              title="Excellence" 
              desc="Good is not enough. We strive for engineering perfection in every project we touch." 
            />
          </div>
        </div>
      </section>

      {/* Owner Detail */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[3rem] p-12 lg:p-20 shadow-xl border border-gray-100 lg:flex items-center gap-20">
            <div className="lg:w-2/5 mb-12 lg:mb-0">
              <img 
                src="https://manoj-pf.netlify.app/developer.jpg" 
                alt={BRAND.owner} 
                className="w-full h-auto rounded-[2rem] shadow-2xl"
              />
            </div>
            <div className="lg:w-3/5">
              <h2 className="text-4xl font-lexend font-bold text-gray-900 mb-6">A Message from {BRAND.owner}</h2>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                <p>
                  "I started this company with a simple realization: many businesses have incredible ideas but lack the technical bridge to realize them. MSP IT Solutions is that bridge."
                </p>
                <p>
                  My background in complex system architecture and user-experience design allows me to see projects from both a technical and a human perspective. We don't just build software; we build tools that empower people to do their best work.
                </p>
                <p>
                  When you work with us, you're not just hiring a vendor. You're gaining a technical partner committed to your long-term success. I personally oversee every major project to ensure it meets our rigorous 'MSP' standard of quality.
                </p>
                <div className="pt-8">
                  <p className="font-lexend font-bold text-gray-900 text-2xl tracking-tight">{BRAND.owner}</p>
                  <p className="text-blue-600 font-bold uppercase tracking-widest text-sm">Founder & Chief Architect</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
