
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Code2, 
  Smartphone, 
  Globe, 
  Cpu, 
  CheckCircle2, 
  Users, 
  Target, 
  Award 
} from 'lucide-react';
import { SERVICES, BRAND, PROJECTS } from '../constants';

const Hero = () => (
  <section className="relative overflow-hidden bg-white py-24 lg:py-32">
    <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
    <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
    
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <div className="lg:flex items-center">
        <div className="lg:w-1/2 mb-16 lg:mb-0">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-sm font-semibold mb-6">
            <span className="flex h-2 w-2 rounded-full bg-blue-600 mr-2"></span>
            Welcome to MSP IT Solutions
          </div>
          <h1 className="text-5xl lg:text-7xl font-lexend font-extrabold text-gray-900 leading-tight mb-6">
            We Build <span className="text-gradient">Intelligent</span> Software for the Future.
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-xl leading-relaxed">
            From modern web applications to tailored enterprise software, we deliver excellence through engineering.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <Link to="/contact" className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all flex items-center justify-center shadow-lg shadow-blue-200">
              Get a Quote <ArrowRight className="ml-2" size={20} />
            </Link>
            <Link to="" className="bg-white border border-gray-200 text-gray-800 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-50 transition-all flex items-center justify-center">
              View Work
            </Link>
          </div>
        </div>
        <div className="lg:w-1/2 relative">
          <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
            <img 
              src="https://www.husson.edu/online/blog/2023/07/future-of-software-development-blog-image.jpg" 
              alt="IT Services" 
              className="w-full h-auto object-cover"
            />
          </div>
          <div className="absolute -top-10 -right-10 bg-white p-6 rounded-2xl shadow-xl z-20 border border-gray-100 hidden sm:block">
            <div className="flex items-center space-x-3">
              <div className="bg-green-100 p-2 rounded-lg text-green-600">
                <CheckCircle2 size={24} />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900">Project Delivered</p>
                <p className="text-xs text-gray-500">150+ Successful Deployments</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const ServicePreview = () => (
  <section className="py-24 bg-gray-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
      <h2 className="text-4xl font-lexend font-bold text-gray-900 mb-4">Our Expertise</h2>
      <p className="text-gray-600 max-w-2xl mx-auto">Providing a comprehensive suite of IT services tailored to help your business thrive in the digital age.</p>
    </div>
    
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {SERVICES.map((s) => {
          const Icon = s.icon === 'Globe' ? Globe : s.icon === 'Smartphone' ? Smartphone : s.icon === 'Code2' ? Code2 : Cpu;
          return (
            <div key={s.id} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all group">
              <div className="bg-blue-50 w-14 h-14 flex items-center justify-center rounded-xl text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Icon size={28} />
              </div>
              <h3 className="text-xl font-lexend font-bold text-gray-900 mb-3">{s.title}</h3>
              <p className="text-gray-600 mb-6 text-sm leading-relaxed">{s.description}</p>
              <Link to="/services" className="text-blue-600 font-bold flex items-center hover:underline">
                Learn More <ArrowRight className="ml-1" size={16} />
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

const AboutSnippet = () => (
  <section className="py-24 bg-white overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="lg:flex items-center space-x-0 lg:space-x-16">
        <div className="lg:w-1/2 mb-12 lg:mb-0 relative">
          <div className="relative z-10 rounded-3xl overflow-hidden aspect-[4/5] shadow-2xl">
            <img 
              src="https://manoj-pf.netlify.app/developer.jpg" 
              alt="Manoj, Founder" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 bg-blue-600 text-white p-8 rounded-2xl shadow-xl z-20 max-w-[280px]">
            <p className="text-lg italic mb-2">"Technology is the lever that moves the world. We provide the force."</p>
            <p className="font-bold">- {BRAND.owner}, Founder</p>
          </div>
        </div>
        <div className="lg:w-1/2">
          <h2 className="text-4xl font-lexend font-bold text-gray-900 mb-8">Meet the Visionary Behind MSP IT Solutions</h2>
          <p className="text-lg text-gray-600 mb-6 leading-relaxed">
            {BRAND.owner} founded MSP IT Solutions with a single mission: to provide world-class software engineering that transforms business potential. With over a decade of experience in the IT industry, Manoj leads a team dedicated to excellence, integrity, and innovation.
          </p>
          <div className="space-y-4 mb-10">
            <div className="flex items-start space-x-3">
              <div className="bg-blue-50 p-2 rounded-lg text-blue-600"><Users size={20} /></div>
              <div>
                <h4 className="font-bold text-gray-900">Client-Centric Approach</h4>
                <p className="text-gray-600">Your goals are our blueprint. We listen first, build second.</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="bg-blue-50 p-2 rounded-lg text-blue-600"><Target size={20} /></div>
              <div>
                <h4 className="font-bold text-gray-900">Result Driven</h4>
                <p className="text-gray-600">We don't just write code; we solve business problems.</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="bg-blue-50 p-2 rounded-lg text-blue-600"><Award size={20} /></div>
              <div>
                <h4 className="font-bold text-gray-900">Quality Assured</h4>
                <p className="text-gray-600">Clean code, robust testing, and scalable architecture as standard.</p>
              </div>
            </div>
          </div>
          <Link to="/about" className="text-blue-600 font-bold border-b-2 border-blue-600 pb-1 hover:text-blue-700 transition-colors">
            Our Full Story
          </Link>
        </div>
      </div>
    </div>
  </section>
);

const Newsletter = () => (
  <section className="py-24 bg-blue-600 relative overflow-hidden">
    <div className="absolute top-0 right-0 opacity-10">
      <div className="w-64 h-64 border-8 border-white rounded-full"></div>
    </div>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
      <h2 className="text-3xl font-lexend font-bold text-white mb-6">Stay Ahead of the Tech Curve</h2>
      <p className="text-blue-100 mb-10 max-w-2xl mx-auto">Get monthly IT tips, security updates, and custom software insights delivered directly to your inbox.</p>
      <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-4" onSubmit={(e) => e.preventDefault()}>
        <input 
          type="email" 
          placeholder="your@email.com" 
          className="flex-grow px-6 py-4 rounded-xl focus:outline-none text-gray-900 shadow-lg"
          required
        />
        <button className="bg-gray-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-black transition-all shadow-lg">
          Subscribe
        </button>
      </form>
    </div>
  </section>
);

export const Home = () => {
  return (
    <div className="animate-in fade-in duration-700">
      <Hero />
      <ServicePreview />
      <AboutSnippet />
      <Newsletter />
    </div>
  );
};
