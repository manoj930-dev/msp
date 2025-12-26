
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Sparkles, MessageSquare, Loader2 } from 'lucide-react';
import { BRAND, SERVICES } from '../constants';
import { getAIQuoteRecommendation } from '../services/geminiService';

export const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [aiInput, setAiInput] = useState({ service: '', budget: '', description: '' });
  const [aiResult, setAiResult] = useState('');
  const [loadingAi, setLoadingAi] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 5000);
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const handleAiQuote = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoadingAi(true);
    const result = await getAIQuoteRecommendation({
      serviceType: aiInput.service,
      budget: aiInput.budget,
      description: aiInput.description
    });
    setAiResult(result);
    setLoadingAi(false);
  };

  return (
    <div className="animate-in fade-in duration-700 pb-20">
      <section className="bg-gray-50 py-20 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-lexend font-bold text-gray-900 mb-6">Let's Connect</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">Have a project in mind? Reach out today for a consultation or use our AI assistant for an instant estimate.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

            {/* Contact Details & Form */}
            <div>
              <div className="mb-12">
                <h2 className="text-3xl font-lexend font-bold text-gray-900 mb-8">Send a Message</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-10">
                  <div className="flex flex-col items-center p-6 bg-white rounded-2xl shadow-sm border border-gray-100 text-center">
                    <div className="bg-blue-50 p-3 rounded-full text-blue-600 mb-4"><Phone size={24} /></div>
                    <p className="text-sm font-bold text-gray-900 mb-1">Call Us</p>

                    <a
                      href={`tel:${BRAND.phone}`}
                      className="text-xs text-gray-500"
                    >
                      {BRAND.phone}
                    </a>


                  </div>
                  <div className="flex flex-col items-center p-6 bg-white rounded-2xl shadow-sm border border-gray-100 text-center">
                    <div className="bg-blue-50 p-3 rounded-full text-blue-600 mb-4"><Mail size={24} /></div>
                    <p className="text-sm font-bold text-gray-900 mb-1">Email Us</p>
                    <a
                      href={`mailto:${BRAND.email}`}
                      className="text-xs text-gray-500"
                    >
                      {BRAND.email}
                    </a>

                  </div>
                  <div className="flex flex-col items-center p-6 bg-white rounded-2xl shadow-sm border border-gray-100 text-center">
                    <div className="bg-blue-50 p-3 rounded-full text-blue-600 mb-4"><MessageSquare size={24} /></div>
                    <p className="text-sm font-bold text-gray-900 mb-1">Message Us</p>
                    <a
                      href={`https://wa.me/${BRAND.phone.replace(/\D/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-gray-500"
                    >
                      {BRAND.phone}
                    </a>


                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">Full Name</label>
                      <input
                        type="text" required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">Email Address</label>
                      <input
                        type="email" required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@example.com"
                        className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Subject</label>
                    <input
                      type="text"
                      placeholder="Project Inquiry"
                      className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Message</label>
                    <textarea
                      required rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us about your project..."
                      className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                    ></textarea>
                  </div>
                  <button className="w-full bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg flex items-center justify-center">
                    <Send size={20} className="mr-2" /> Send Inquiry
                  </button>
                  {formSubmitted && (
                    <div className="bg-green-50 text-green-700 p-4 rounded-xl text-center font-bold">
                      Success! Your message has been sent.
                    </div>
                  )}
                </form>
              </div>
            </div>

            {/* AI Assistant Sidebar */}
            <div>
              <div className="bg-gradient-to-br from-gray-900 to-blue-900 rounded-[2.5rem] p-10 text-white shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-10"><Sparkles size={120} /></div>

                <h2 className="text-3xl font-lexend font-bold mb-4 flex items-center">
                  <Sparkles className="text-blue-400 mr-3" />
                  Instant AI Quote
                </h2>
                <p className="text-blue-200 mb-8">Get a professional technical assessment and rough estimate in seconds using our AI IT Consultant.</p>

                <form onSubmit={handleAiQuote} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-blue-100">Service Needed</label>
                    <select
                      value={aiInput.service}
                      onChange={(e) => setAiInput({ ...aiInput, service: e.target.value })}
                      className="w-full px-5 py-3 rounded-xl bg-white/10 border border-white/20 focus:outline-none focus:bg-white/20 transition-all text-white appearance-none"
                    >
                      <option value="" className="text-gray-900">Select a service</option>
                      {SERVICES.map(s => <option key={s.id} value={s.title} className="text-gray-900">{s.title}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-blue-100">Estimated Budget</label>
                    <select
                      value={aiInput.budget}
                      onChange={(e) => setAiInput({ ...aiInput, budget: e.target.value })}
                      className="w-full px-5 py-3 rounded-xl bg-white/10 border border-white/20 focus:outline-none focus:bg-white/20 transition-all text-white appearance-none"
                    >
                      <option value="" className="text-gray-900">Select range</option>
                      <option value="Under $5k" className="text-gray-900">Under $5k</option>
                      <option value="$5k - $20k" className="text-gray-900">$5k - $20k</option>
                      <option value="$20k - $50k" className="text-gray-900">$20k - $50k</option>
                      <option value="$50k+" className="text-gray-900">$50k+</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-blue-100">Project Description</label>
                    <textarea
                      rows={3}
                      value={aiInput.description}
                      onChange={(e) => setAiInput({ ...aiInput, description: e.target.value })}
                      placeholder="e.g. Build an e-commerce app with customer dashboard..."
                      className="w-full px-5 py-3 rounded-xl bg-white/10 border border-white/20 focus:outline-none focus:bg-white/20 transition-all text-white placeholder:text-white/40 resize-none"
                    ></textarea>
                  </div>
                  <button
                    disabled={loadingAi}
                    className="w-full bg-blue-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-400 transition-all shadow-lg flex items-center justify-center disabled:opacity-50"
                  >
                    {loadingAi ? <Loader2 className="animate-spin mr-2" /> : <MessageSquare className="mr-2" />}
                    Get AI Recommendation
                  </button>
                </form>

                {aiResult && (
                  <div className="mt-10 p-6 bg-white/10 rounded-2xl border border-white/20 animate-in fade-in slide-in-from-top-4">
                    <h4 className="text-blue-400 font-bold mb-3 flex items-center">
                      <Sparkles size={16} className="mr-2" /> AI Technical Review
                    </h4>
                    <p className="text-sm text-blue-50 leading-relaxed whitespace-pre-wrap">{aiResult}</p>
                    <p className="text-[10px] text-white/40 mt-4 italic">Note: AI estimates are for informational purposes only. Contact Manoj for a formal quote.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
