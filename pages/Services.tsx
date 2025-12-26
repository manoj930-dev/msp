
import React from 'react';
import { 
  Globe, 
  Smartphone, 
  Code2, 
  Cpu, 
  Layers, 
  Layout, 
  Zap, 
  Lock, 
  RefreshCcw, 
  Cloud 
} from 'lucide-react';
import { SERVICES } from '../constants';

const FeatureItem = ({ icon: Icon, title, desc }: any) => (
  <div className="flex items-start space-x-4">
    <div className="bg-blue-100 p-3 rounded-lg text-blue-600 shrink-0">
      <Icon size={24} />
    </div>
    <div>
      <h4 className="font-bold text-gray-900 mb-1">{title}</h4>
      <p className="text-sm text-gray-600">{desc}</p>
    </div>
  </div>
);

export const Services = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      {/* Header */}
      <section className="bg-gray-900 text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-lexend font-bold mb-6">Solutions Engineered for Growth</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">We don't just build apps; we architect the digital future of your business.</p>
        </div>
      </section>

      {/* Service Detail Blocks */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-32">
          {SERVICES.map((s, idx) => {
            const Icon = s.icon === 'Globe' ? Globe : s.icon === 'Smartphone' ? Smartphone : s.icon === 'Code2' ? Code2 : Cpu;
            const isEven = idx % 2 === 0;
            return (
              <div key={s.id} className={`flex flex-col lg:flex-row items-center gap-16 ${isEven ? '' : 'lg:flex-row-reverse'}`}>
                <div className="lg:w-1/2">
                  <div className="inline-flex items-center px-4 py-2 bg-blue-50 text-blue-600 rounded-xl font-bold mb-6">
                    <Icon size={20} className="mr-2" />
                    {s.title}
                  </div>
                  <h2 className="text-4xl font-lexend font-bold text-gray-900 mb-6">{s.title} Solutions</h2>
                  <p className="text-lg text-gray-600 mb-10 leading-relaxed">{s.longDescription}</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <FeatureItem icon={Zap} title="High Performance" desc="Optimized for speed and efficiency." />
                    <FeatureItem icon={Lock} title="Secure by Design" desc="Industry-standard security protocols." />
                    <FeatureItem icon={RefreshCcw} title="Scalable" desc="Built to grow with your user base." />
                    <FeatureItem icon={Cloud} title="Cloud Ready" desc="Seamlessly deployed to AWS/Azure." />
                  </div>
                </div>
                <div className="lg:w-1/2">
                  <div className="relative">
                    <div className="absolute inset-0 bg-blue-600 rounded-2xl transform rotate-3 scale-105 opacity-10"></div>
                    <img 
                      src={`https://techeunoiainternational.com/wp-content/uploads/2024/12/website-maker-in-agra.gif`} 
                      alt={s.title} 
                      className="relative z-10 rounded-2xl shadow-xl w-full h-auto object-cover border-4 border-white"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-12 text-center text-white">
          <h2 className="text-3xl font-lexend font-bold mb-6">Ready to bring your idea to life?</h2>
          <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">Let's discuss your project and provide you with a tailored roadmap for success.</p>
          <a href="#/contact" className="bg-white text-blue-600 px-10 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-all inline-block">
            Start Your Journey
          </a>
        </div>
      </section>
    </div>
  );
};
