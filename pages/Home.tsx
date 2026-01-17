
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Clock, Shield, Search, MapPin, CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { SERVICES, CORE_VALUES, PHONE_NUMBER, HERO_SLIDES } from '../constants';

const Home: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [serviceIndex, setServiceIndex] = useState(0);
  const [howItWorksIndex, setHowItWorksIndex] = useState(0);

  // Hero Slider Effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  // Services Auto-swipe Effect (Logistics Ecosystem)
  useEffect(() => {
    const interval = setInterval(() => {
      nextService();
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  // How It Works Auto-swipe Effect
  useEffect(() => {
    const interval = setInterval(() => {
      nextHowItWorks();
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  const nextService = () => setServiceIndex((prev) => (prev + 1) % SERVICES.length);
  const prevService = () => setServiceIndex((prev) => (prev - 1 + SERVICES.length) % SERVICES.length);

  const nextHowItWorks = () => setHowItWorksIndex((prev) => (prev + 1) % 4);
  const prevHowItWorks = () => setHowItWorksIndex((prev) => (prev - 1 + 4) % 4);

  const steps = [
    { step: "01", title: "Book Delivery", desc: "Request pickup through our app or WhatsApp." },
    { step: "02", title: "Item Picked Up", desc: "Our dispatch riders arrive at your door." },
    { step: "03", title: "Safe Transit", desc: "Your parcel is tracked every step of the way." },
    { step: "04", title: "Successful Delivery", desc: "Delivered to recipient with digital proof." },
  ];

  return (
    <div className="w-full">
      {/* Cinematic Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-slate-950 overflow-hidden">
        <div className="absolute inset-0 z-0">
          {HERO_SLIDES.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-all duration-[2000ms] ease-out transform ${
                index === currentSlide 
                  ? 'opacity-100 translate-x-0 scale-100 z-10' 
                  : 'opacity-0 -translate-x-full scale-110 z-0'
              }`}
            >
              <img 
                src={slide.url} 
                alt={slide.title}
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
            </div>
          ))}
          <div className="absolute top-[10%] -left-[10%] w-[50%] h-[50%] bg-blue-600/10 blur-[150px] rounded-full pointer-events-none z-20"></div>
          <div className="absolute bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-red-600/5 blur-[150px] rounded-full pointer-events-none z-20"></div>
        </div>

        <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-white">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 animate-in fade-in slide-in-from-left-8 duration-1000">
              <div className="inline-flex items-center space-x-2 bg-blue-600/20 border border-blue-500/30 px-4 py-1.5 rounded-full text-blue-400 text-sm font-semibold tracking-wide">
                <Star className="w-4 h-4 fill-current animate-pulse" />
                <span>#1 Logistics Brand in Nigeria</span>
              </div>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-heading leading-none tracking-tight">
                Swift Logistics <br />
                <span className="text-blue-500">Without Limits.</span>
              </h1>
              <p className="text-xl text-slate-300 max-w-xl leading-relaxed font-light">
                Experience the republic of efficiency. We move parcels across Lagos, Nigeria, and the globe with absolute transparency, high-speed transit, and premium care.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link 
                  to="/contact" 
                  className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-5 rounded-2xl font-bold text-lg shadow-2xl shadow-blue-900/40 transition-all flex items-center justify-center space-x-2 group active:scale-95"
                >
                  <span>Start Shipping Now</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </Link>
                <Link 
                  to="/services" 
                  className="bg-white/5 hover:bg-white/10 backdrop-blur-xl text-white px-10 py-5 rounded-2xl font-bold text-lg border border-white/10 transition-all text-center active:scale-95"
                >
                  Explore Services
                </Link>
              </div>
            </div>

            <div className="hidden lg:block animate-in fade-in slide-in-from-right-12 duration-1000 delay-200">
              <div className="bg-white/5 backdrop-blur-2xl rounded-[3rem] p-12 border border-white/10 shadow-3xl relative group overflow-hidden">
                <div className="absolute -top-6 -right-6 bg-red-600 text-white px-8 py-3 rounded-full font-bold shadow-2xl animate-bounce z-40">
                  Live Tracking
                </div>
                <div className="space-y-8 relative z-10">
                  <div className="flex justify-between items-center border-b border-white/10 pb-6">
                    <h3 className="text-xl font-bold font-heading">Quick Status Check</h3>
                    <Search className="w-6 h-6 text-slate-400 group-hover:text-blue-400 transition-colors" />
                  </div>
                  <div className="space-y-6">
                    <div className="bg-white/10 p-6 rounded-3xl border border-white/5 group-hover:bg-white/20 transition-all">
                      <div className="text-xs text-slate-400 uppercase font-bold mb-1 tracking-widest">Active Tracking ID</div>
                      <div className="text-2xl font-bold font-mono tracking-widest text-blue-400">DR-1092384-NG</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Slide Arrows */}
        <div className="absolute bottom-12 right-12 z-40 flex space-x-4">
          <button onClick={prevSlide} className="p-3 rounded-full bg-white/10 border border-white/10 text-white hover:bg-white/20 transition-all"><ChevronLeft className="w-6 h-6" /></button>
          <button onClick={nextSlide} className="p-3 rounded-full bg-white/10 border border-white/10 text-white hover:bg-white/20 transition-all"><ChevronRight className="w-6 h-6" /></button>
        </div>
      </section>

      {/* Logistics Ecosystem Section - Auto-swiping Carousel */}
      <section className="py-24 bg-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="text-blue-700 font-bold uppercase tracking-widest text-sm">Logistics Ecosystem</h2>
            <h3 className="text-3xl md:text-5xl font-bold font-heading text-slate-900 leading-tight">Tailored Solutions</h3>
          </div>

          <div className="relative h-[650px] md:h-[550px]">
            {/* Nav Controls for Services */}
            <div className="absolute inset-y-0 left-0 flex items-center z-40 -ml-4 md:-ml-8">
              <button 
                onClick={prevService}
                className="p-4 rounded-full bg-white shadow-xl text-slate-900 border border-slate-100 hover:bg-slate-50 hover:scale-110 active:scale-95 transition-all"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            </div>
            <div className="absolute inset-y-0 right-0 flex items-center z-40 -mr-4 md:-mr-8">
              <button 
                onClick={nextService}
                className="p-4 rounded-full bg-white shadow-xl text-slate-900 border border-slate-100 hover:bg-slate-50 hover:scale-110 active:scale-95 transition-all"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {SERVICES.map((service, index) => (
              <div 
                key={service.id} 
                className={`absolute inset-0 transition-all duration-[2000ms] ease-in-out transform flex flex-col items-center justify-center ${
                  index === serviceIndex 
                    ? 'opacity-100 translate-x-0 blur-none z-20' 
                    : index < serviceIndex 
                      ? 'opacity-0 -translate-x-full blur-lg z-10' 
                      : 'opacity-0 translate-x-full blur-lg z-10'
                }`}
              >
                <div className="group bg-white rounded-[3rem] overflow-hidden border border-slate-100 shadow-2xl max-w-4xl w-full flex flex-col md:flex-row h-full">
                  <div className="md:w-1/2 h-64 md:h-full relative overflow-hidden">
                    <img src={service.imageUrl} alt={service.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[3000ms]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
                  </div>
                  <div className="p-10 md:p-12 md:w-1/2 flex flex-col justify-center space-y-6">
                    <div className="bg-blue-50 p-4 rounded-2xl w-fit text-blue-600 transition-transform duration-700 group-hover:rotate-12">
                      {service.icon}
                    </div>
                    <h4 className="text-3xl font-bold font-heading text-slate-900">{service.title}</h4>
                    <p className="text-slate-600 text-lg leading-relaxed">{service.description}</p>
                    <Link to="/services" className="inline-flex items-center text-blue-700 font-bold text-lg group-hover:gap-2 transition-all">
                      <span>Explore details</span>
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {/* Indicators */}
          <div className="flex justify-center space-x-2 mt-8">
            {SERVICES.map((_, i) => (
              <button 
                key={i} 
                onClick={() => setServiceIndex(i)}
                className={`h-2 rounded-full transition-all duration-500 ${i === serviceIndex ? 'w-10 bg-blue-600' : 'w-2 bg-slate-200 hover:bg-slate-300'}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works - Horizontal Auto-swipe Carousel */}
      <section className="py-24 bg-slate-900 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <h3 className="text-3xl md:text-5xl font-bold font-heading text-white">How It Works</h3>
            <p className="text-slate-400 mt-4">A seamless journey from booking to delivery.</p>
          </div>
          
          <div className="relative h-64 flex items-center justify-center">
             {/* Nav Controls for How It Works */}
            <div className="absolute inset-y-0 left-0 md:left-24 flex items-center z-40">
              <button onClick={prevHowItWorks} className="p-2 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/20 transition-all"><ChevronLeft className="w-5 h-5" /></button>
            </div>
            <div className="absolute inset-y-0 right-0 md:right-24 flex items-center z-40">
              <button onClick={nextHowItWorks} className="p-2 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/20 transition-all"><ChevronRight className="w-5 h-5" /></button>
            </div>

            {steps.map((item, idx) => (
              <div 
                key={idx} 
                className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-[2000ms] ease-in-out ${
                  idx === howItWorksIndex 
                    ? 'opacity-100 translate-x-0 blur-none' 
                    : idx < howItWorksIndex 
                      ? 'opacity-0 -translate-x-[50%] blur-sm' 
                      : 'opacity-0 translate-x-[50%] blur-sm'
                }`}
              >
                <div className="text-center space-y-4">
                  <div className="text-8xl font-black text-white/5 absolute -top-12 left-1/2 -translate-x-1/2 pointer-events-none">{item.step}</div>
                  <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto text-white text-xl font-bold shadow-2xl shadow-blue-500/20 mb-4 transition-transform duration-1000 rotate-[360deg] scale-100">
                    {idx + 1}
                  </div>
                  <h4 className="font-bold text-white text-2xl font-heading">{item.title}</h4>
                  <p className="text-slate-400 text-lg max-w-md mx-auto">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center space-x-2 mt-12">
            {steps.map((_, i) => (
              <button 
                key={i} 
                onClick={() => setHowItWorksIndex(i)}
                className={`h-1.5 rounded-full transition-all duration-500 ${i === howItWorksIndex ? 'w-12 bg-white' : 'w-4 bg-white/20'}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="w-full lg:w-1/2 relative group">
               <div className="absolute -inset-4 bg-blue-100/50 rounded-[3rem] -rotate-3 scale-95 group-hover:rotate-0 group-hover:scale-100 transition-all duration-700"></div>
               <img 
                src="https://images.unsplash.com/photo-1580674684081-7617fbf3d745?auto=format&fit=crop&q=80&w=1200" 
                alt="Delivery professional" 
                className="rounded-[2.5rem] shadow-2xl relative z-10 w-full object-cover h-[600px]"
              />
              <div className="absolute -bottom-8 -right-8 bg-slate-900 text-white p-8 rounded-3xl shadow-2xl z-20 max-w-[280px] hidden md:block border border-white/10">
                <div className="flex items-center space-x-2 text-blue-400 mb-2">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-bold font-heading uppercase text-xs tracking-widest">Efficiency Pro</span>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">Our logistics system is optimized for real-time traffic.</p>
              </div>
            </div>

            <div className="w-full lg:w-1/2 space-y-10">
              <div className="space-y-6">
                <h2 className="text-red-600 font-bold uppercase tracking-widest text-sm">The DR1 Advantage</h2>
                <h3 className="text-4xl md:text-5xl font-bold font-heading text-slate-900 leading-tight">Built on Trust</h3>
                <p className="text-slate-600 text-lg leading-relaxed">
                  We move trust. Our commitment to excellence ensures your items are handled with the utmost care from origin to destination.
                </p>
              </div>

              <div className="space-y-8">
                {CORE_VALUES.map((val, idx) => (
                  <div key={idx} className="flex items-start space-x-6 group">
                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 group-hover:bg-blue-600 group-hover:text-white group-hover:shadow-lg transition-all duration-300">
                      {val.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-xl font-heading mb-1">{val.title}</h4>
                      <p className="text-slate-500 leading-relaxed">{val.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-blue-700 rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden shadow-2xl shadow-blue-200">
            <div className="relative z-10 space-y-8">
              <h2 className="text-4xl md:text-6xl font-bold font-heading text-white max-w-4xl mx-auto leading-tight">Ready to Ship?</h2>
              <p className="text-blue-100 text-lg md:text-xl max-w-2xl mx-auto">
                Experience logistics without limits. We're ready to move whenever you are.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
                <Link to="/contact" className="bg-white text-blue-700 px-12 py-5 rounded-2xl font-bold text-xl hover:bg-blue-50 transition-all shadow-xl w-full sm:w-auto">
                  Request Delivery
                </Link>
                <a href={`tel:${PHONE_NUMBER}`} className="text-white font-bold text-lg flex items-center space-x-3 group w-full sm:w-auto justify-center">
                  <div className="bg-white/20 p-2 rounded-full"><Clock className="w-5 h-5" /></div>
                  <span>Call {PHONE_NUMBER}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
