
import React from 'react';
import { SERVICES } from '../constants';
import { CheckCircle2, ArrowRight, Shield, Zap, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-slate-900 py-32 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
           <img 
            src="https://images.unsplash.com/photo-1566576721346-d4a3b4eaad55?auto=format&fit=crop&q=80&w=2000" 
            alt="Logistic network"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-5xl md:text-7xl font-bold font-heading text-white mb-6">Our Services</h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Professional logistics solutions engineered for the demands of the modern world. Speed, security, and global connectivity.
          </p>
        </div>
      </div>

      {/* Main Services Breakdown */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-32">
            {SERVICES.map((service, idx) => (
              <div key={service.id} className={`flex flex-col lg:flex-row gap-16 items-center ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
                <div className="w-full lg:w-1/2">
                  <div className="relative group rounded-[2.5rem] overflow-hidden shadow-2xl">
                    <img 
                      src={service.imageUrl} 
                      alt={service.title} 
                      className="w-full h-[500px] object-cover group-hover:scale-110 transition-transform duration-1000"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent"></div>
                    <div className="absolute bottom-8 left-8 flex items-center space-x-4">
                       <div className="bg-white p-4 rounded-2xl text-blue-700 shadow-xl">
                        {service.icon}
                       </div>
                       <div className="text-white">
                         <div className="text-xs font-bold uppercase tracking-widest opacity-80">Logistics Service</div>
                         <div className="text-lg font-bold font-heading">Certified Operations</div>
                       </div>
                    </div>
                  </div>
                </div>

                <div className="w-full lg:w-1/2 space-y-8">
                  <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-xs font-bold uppercase tracking-wider">
                    Tier-1 Solution
                  </div>
                  <h2 className="text-4xl md:text-5xl font-bold font-heading text-slate-900 leading-tight">{service.title}</h2>
                  <p className="text-slate-600 text-xl leading-relaxed">
                    {service.description}
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex items-start space-x-3 text-slate-700">
                      <div className="mt-1 bg-green-100 p-1 rounded-full"><CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" /></div>
                      <div>
                        <span className="font-bold block">Secure Handling</span>
                        <span className="text-sm text-slate-500">Industry-leading safety protocols.</span>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3 text-slate-700">
                      <div className="mt-1 bg-green-100 p-1 rounded-full"><CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" /></div>
                      <div>
                        <span className="font-bold block">Live Tracking</span>
                        <span className="text-sm text-slate-500">Monitor your shipment 24/7.</span>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3 text-slate-700">
                      <div className="mt-1 bg-green-100 p-1 rounded-full"><CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" /></div>
                      <div>
                        <span className="font-bold block">Nationwide Fleet</span>
                        <span className="text-sm text-slate-500">Every state is within our reach.</span>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3 text-slate-700">
                      <div className="mt-1 bg-green-100 p-1 rounded-full"><CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" /></div>
                      <div>
                        <span className="font-bold block">24/7 Dispatch</span>
                        <span className="text-sm text-slate-500">No time is too early or late.</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6">
                    <Link to="/contact" className="inline-flex items-center space-x-3 bg-slate-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-slate-800 transition-all shadow-xl group">
                      <span>Request a Quote</span>
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ/Trust Section */}
      <section className="py-24 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="text-center space-y-4">
                <div className="bg-blue-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto text-blue-600">
                  <Shield className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold font-heading">Insured Shipments</h4>
                <p className="text-slate-500 text-sm">Every parcel is covered by our comprehensive logistics insurance policy.</p>
              </div>
              <div className="text-center space-y-4">
                <div className="bg-red-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto text-red-600">
                  <Zap className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold font-heading">Express Delivery</h4>
                <p className="text-slate-500 text-sm">Same-day options available for Lagos and select interstate routes.</p>
              </div>
              <div className="text-center space-y-4">
                <div className="bg-slate-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto text-slate-900">
                  <Globe className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold font-heading">Global Network</h4>
                <p className="text-slate-500 text-sm">Connecting Nigerian businesses to the world via DHL Express & Airfreight.</p>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
