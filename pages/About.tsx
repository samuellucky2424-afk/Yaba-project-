
import React from 'react';
import { Target, Eye, Heart, Award, ShieldCheck, Globe2 } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Hero Header */}
      <section className="bg-slate-900 py-24 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-600/10 skew-x-12 transform translate-x-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6">Our Journey Towards Perfect Logistics</h1>
            <p className="text-slate-400 text-lg md:text-xl leading-relaxed">
              Delivery Republic 1 was founded on a simple promise: to make shipping easier, faster, and more reliable for everyone.
            </p>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-blue-700 font-bold uppercase tracking-widest text-sm">Company Introduction</h2>
              <h3 className="text-3xl md:text-4xl font-bold font-heading text-slate-900">Moving Beyond Boundaries</h3>
              <p className="text-slate-600 text-lg leading-relaxed">
                Founded in Nigeria, Delivery Republic 1 has grown into a leading logistics provider known for efficiency and integrity. We specialize in providing end-to-end solutions that help businesses scale and individuals stay connected.
              </p>
              <p className="text-slate-600 text-lg leading-relaxed">
                From local bike deliveries in the bustling streets of Lagos to airfreight cargo across continents, our infrastructure is built to handle it all. Our team consists of logistics veterans who understand the nuances of the African and global supply chain.
              </p>
              
              <div className="grid grid-cols-2 gap-6 pt-6">
                <div className="border-l-4 border-blue-600 pl-4">
                  <div className="text-2xl font-bold text-slate-900">100%</div>
                  <div className="text-sm text-slate-500">Delivery Guarantee</div>
                </div>
                <div className="border-l-4 border-red-600 pl-4">
                  <div className="text-2xl font-bold text-slate-900">Secure</div>
                  <div className="text-sm text-slate-500">Handling Policy</div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=1000" 
                alt="Logistics center" 
                className="rounded-3xl shadow-2xl w-full h-[500px] object-cover"
              />
              <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-2xl shadow-xl hidden md:block max-w-[300px] border border-slate-100">
                <Award className="w-10 h-10 text-blue-600 mb-4" />
                <h4 className="font-bold text-slate-900 mb-2">Excellence Award 2024</h4>
                <p className="text-xs text-slate-500">Recognized for outstanding interstate logistics and delivery efficiency.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white p-12 rounded-3xl shadow-lg border border-slate-100 space-y-6">
              <div className="bg-blue-100 p-4 rounded-2xl inline-block">
                <Target className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold font-heading text-slate-900">Our Mission</h3>
              <p className="text-slate-600 text-lg leading-relaxed">
                To provide seamless, reliable, and innovative logistics solutions that bridge the gap between businesses and consumers, fostering economic growth and connectivity across Nigeria and beyond.
              </p>
            </div>
            
            <div className="bg-white p-12 rounded-3xl shadow-lg border border-slate-100 space-y-6">
              <div className="bg-red-100 p-4 rounded-2xl inline-block">
                <Eye className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold font-heading text-slate-900">Our Vision</h3>
              <p className="text-slate-600 text-lg leading-relaxed">
                To be the most trusted and preferred logistics brand in Africa, recognized for our commitment to speed, safety, and technological integration in every package we deliver.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats and Commitments */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
          <h3 className="text-3xl md:text-4xl font-bold font-heading text-slate-900">Our Core Commitments</h3>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8">
              <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-8 h-8 text-red-600" />
              </div>
              <h4 className="text-xl font-bold font-heading mb-3">Customer First</h4>
              <p className="text-slate-500 text-sm">We listen to your needs and tailor our services to match them perfectly.</p>
            </div>
            <div className="text-center p-8">
              <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShieldCheck className="w-8 h-8 text-blue-600" />
              </div>
              <h4 className="text-xl font-bold font-heading mb-3">Guaranteed Safety</h4>
              <p className="text-slate-500 text-sm">Your items are insured and handled with specialized care at every point.</p>
            </div>
            <div className="text-center p-8">
              <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Globe2 className="w-8 h-8 text-blue-800" />
              </div>
              <h4 className="text-xl font-bold font-heading mb-3">Global Reach</h4>
              <p className="text-slate-500 text-sm">Expanding our network daily to bring the world closer to your doorstep.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
