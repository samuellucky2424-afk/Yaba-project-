
import React, { useState } from 'react';
import { Phone, MessageCircle, Instagram, Music2, Mail, MapPin, Send, CheckCircle, Building2, Briefcase } from 'lucide-react';
import { PHONE_NUMBER, WHATSAPP_LINK, INSTAGRAM_HANDLE, TIKTOK_HANDLE } from '../constants';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [bizSubmitted, setBizSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleBizSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBizSubmitted(true);
    setTimeout(() => setBizSubmitted(false), 5000);
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-slate-900 py-24 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img 
            src="https://images.unsplash.com/photo-1557426272-fc759fdf7a8d?auto=format&fit=crop&q=80&w=2000" 
            alt="Business collaboration"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold font-heading text-white mb-6">Get in Touch</h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto">
            Have questions or want to request a delivery? We're here to help you 24/7.
          </p>
        </div>
      </div>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
            {/* Contact Information */}
            <div className="space-y-12">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold font-heading text-slate-900">Contact Channels</h2>
                <p className="text-slate-600 text-lg">
                  Reach out via your preferred method. Our support team responds typically within minutes during business hours.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <a 
                  href={`tel:${PHONE_NUMBER}`}
                  className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center space-x-4 hover:shadow-md transition-all group"
                >
                  <div className="bg-blue-100 p-3 rounded-xl text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Call Us</div>
                    <div className="text-lg font-bold text-slate-900">{PHONE_NUMBER}</div>
                  </div>
                </a>

                <a 
                  href={WHATSAPP_LINK}
                  target="_blank"
                  className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center space-x-4 hover:shadow-md transition-all group"
                >
                  <div className="bg-green-100 p-3 rounded-xl text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                    <MessageCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">WhatsApp</div>
                    <div className="text-lg font-bold text-slate-900">Chat Now</div>
                  </div>
                </a>

                <a 
                  href={`https://instagram.com/${INSTAGRAM_HANDLE.replace('@','')}`}
                  target="_blank"
                  className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center space-x-4 hover:shadow-md transition-all group"
                >
                  <div className="bg-pink-100 p-3 rounded-xl text-pink-600 group-hover:bg-pink-600 group-hover:text-white transition-colors">
                    <Instagram className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Instagram</div>
                    <div className="text-lg font-bold text-slate-900">{INSTAGRAM_HANDLE}</div>
                  </div>
                </a>

                <a 
                  href={`https://tiktok.com/${TIKTOK_HANDLE}`}
                  target="_blank"
                  className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center space-x-4 hover:shadow-md transition-all group"
                >
                  <div className="bg-slate-100 p-3 rounded-xl text-slate-900 group-hover:bg-slate-900 group-hover:text-white transition-colors">
                    <Music2 className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">TikTok</div>
                    <div className="text-lg font-bold text-slate-900">{TIKTOK_HANDLE}</div>
                  </div>
                </a>
              </div>

              <div className="space-y-6 pt-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-slate-200 p-3 rounded-xl">
                    <MapPin className="w-6 h-6 text-slate-700" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Head Office Location</h4>
                    <p className="text-slate-500">Ikeja, Lagos, Nigeria. Our hubs are located strategically for swift logistics.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-slate-200 p-3 rounded-xl">
                    <Mail className="w-6 h-6 text-slate-700" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Email Support</h4>
                    <p className="text-slate-500">support@deliveryrepublic1.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-slate-200 relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-2xl font-bold font-heading text-slate-900 mb-8">Send us a Message</h3>
                
                {submitted ? (
                  <div className="bg-green-50 text-green-700 p-8 rounded-2xl border border-green-100 text-center animate-in zoom-in-95 duration-300">
                    <CheckCircle className="w-16 h-16 mx-auto mb-4 text-green-500" />
                    <h4 className="text-xl font-bold mb-2">Message Sent!</h4>
                    <p>Thank you for reaching out. We'll get back to you within 24 hours.</p>
                    <button 
                      onClick={() => setSubmitted(false)}
                      className="mt-6 text-green-700 font-bold underline underline-offset-4"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700">Full Name</label>
                        <input 
                          type="text" 
                          required 
                          placeholder="John Doe"
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700">Phone Number</label>
                        <input 
                          type="tel" 
                          required 
                          placeholder="090 1234 5678"
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Email Address</label>
                      <input 
                        type="email" 
                        required 
                        placeholder="john@example.com"
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Service Required</label>
                      <select className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all">
                        <option>Lagos Door-to-Door</option>
                        <option>Interstate Delivery</option>
                        <option>Airfreight Cargo</option>
                        <option>DHL Express</option>
                        <option>Foodstuffs Shipping</option>
                        <option>Warehousing</option>
                        <option>Other</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">How can we help you?</label>
                      <textarea 
                        rows={4}
                        required
                        placeholder="Describe your shipment needs..."
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                      ></textarea>
                    </div>

                    <button 
                      type="submit"
                      className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-200 flex items-center justify-center space-x-2 transition-all active:scale-95"
                    >
                      <Send className="w-5 h-5" />
                      <span>Send Message</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* New Business Registration Section */}
          <div className="bg-blue-900 rounded-[2.5rem] p-8 md:p-16 text-white relative overflow-hidden shadow-2xl border border-blue-800">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-800 opacity-20 skew-x-12 transform translate-x-32 pointer-events-none"></div>
            
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-blue-600/30 p-4 rounded-2xl inline-block border border-blue-500/20">
                  <Building2 className="w-10 h-10 text-blue-400" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold font-heading">Business Registration</h2>
                <p className="text-blue-100 text-lg leading-relaxed">
                  Looking for a long-term logistics partnership? Register your company to enjoy discounted rates, priority dispatch, and dedicated account management.
                </p>
                <div className="space-y-4 pt-4">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-blue-400" />
                    <span className="text-sm font-medium">Corporate Pricing Tier</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-blue-400" />
                    <span className="text-sm font-medium">Monthly Invoicing Options</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-blue-400" />
                    <span className="text-sm font-medium">Dedicated Support Team</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-3">
                <div className="bg-white rounded-3xl p-8 md:p-10 text-slate-900 shadow-2xl">
                  {bizSubmitted ? (
                    <div className="text-center py-10 space-y-4 animate-in fade-in zoom-in-95">
                      <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto text-blue-600">
                        <Briefcase className="w-8 h-8" />
                      </div>
                      <h3 className="text-2xl font-bold">Registration Received</h3>
                      <p className="text-slate-500">Our partnership team will review your application and contact you within 48 hours.</p>
                      <button 
                        onClick={() => setBizSubmitted(false)}
                        className="text-blue-600 font-bold hover:underline underline-offset-4"
                      >
                        New registration
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleBizSubmit} className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700">Company Name</label>
                        <input 
                          type="text" 
                          required 
                          placeholder="Delivery Republic 1 Partner Ltd"
                          className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                        />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-slate-700">Business Email</label>
                          <input 
                            type="email" 
                            required 
                            placeholder="partnerships@company.com"
                            className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-slate-700">Phone Number</label>
                          <input 
                            type="tel" 
                            required 
                            placeholder="Corporate line"
                            className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                          />
                        </div>
                      </div>
                      <button 
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-5 rounded-xl shadow-lg transition-all active:scale-[0.98] flex items-center justify-center space-x-2"
                      >
                        <Building2 className="w-5 h-5" />
                        <span>Register Business</span>
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto h-[400px] bg-slate-200 rounded-[2rem] overflow-hidden relative shadow-inner border border-slate-300">
           <div className="absolute inset-0 bg-slate-300 flex items-center justify-center">
             <div className="text-center space-y-4">
                <MapPin className="w-12 h-12 text-slate-500 mx-auto" />
                <p className="text-slate-600 font-bold">Lagos Head Office (Map Integration)</p>
             </div>
           </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
