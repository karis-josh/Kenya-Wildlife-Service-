
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Shield, Users } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center text-white">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/id/1024/1920/1080" 
            alt="Elephant in the savannah" 
            className="w-full h-full object-cover brightness-50"
          />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Protecting Kenya's <span className="text-emerald-400">Natural Majesty</span>
          </h1>
          <p className="text-xl md:text-2xl mb-10 text-stone-200">
            Join us in our mission to conserve, manage, and protect Kenya's diverse wildlife and their habitats.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              to="/parks" 
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-full font-bold flex items-center transition-all group"
            >
              Explore Parks <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              to="/wildlife" 
              className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-full font-bold transition-all"
            >
              Meet Our Wildlife
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold text-emerald-700 mb-2">25+</div>
            <div className="text-stone-500 uppercase tracking-widest text-xs font-semibold">National Parks</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-emerald-700 mb-2">29+</div>
            <div className="text-stone-500 uppercase tracking-widest text-xs font-semibold">National Reserves</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-emerald-700 mb-2">4+</div>
            <div className="text-stone-500 uppercase tracking-widest text-xs font-semibold">Marine Parks</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-emerald-700 mb-2">350+</div>
            <div className="text-stone-500 uppercase tracking-widest text-xs font-semibold">Conservation Areas</div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Core Pillars</h2>
            <p className="text-stone-600 max-w-2xl mx-auto">
              The Kenya Wildlife Service is dedicated to maintaining the delicate balance between wildlife protection and sustainable tourism.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100 hover:shadow-md transition-shadow">
              <div className="bg-emerald-100 p-3 rounded-xl w-fit mb-6">
                <Shield className="h-8 w-8 text-emerald-700" />
              </div>
              <h3 className="text-xl font-bold mb-3">Enforcement & Protection</h3>
              <p className="text-stone-600 leading-relaxed">
                Operating a highly specialized security division to combat poaching and illegal trade in wildlife products.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100 hover:shadow-md transition-shadow">
              <div className="bg-amber-100 p-3 rounded-xl w-fit mb-6">
                <Compass className="h-8 w-8 text-amber-700" />
              </div>
              <h3 className="text-xl font-bold mb-3">Conservation Education</h3>
              <p className="text-stone-600 leading-relaxed">
                Empowering communities and the next generation through environmental awareness and stewardship programs.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100 hover:shadow-md transition-shadow">
              <div className="bg-blue-100 p-3 rounded-xl w-fit mb-6">
                <Users className="h-8 w-8 text-blue-700" />
              </div>
              <h3 className="text-xl font-bold mb-3">Sustainable Tourism</h3>
              <p className="text-stone-600 leading-relaxed">
                Managing tourism activities to ensure they contribute to conservation while providing world-class experiences.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Parks Preview */}
      <section className="py-24 bg-stone-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-bold mb-4">Iconic Destinations</h2>
              <p className="text-stone-400 max-w-xl">
                From the snow-capped peaks of Mt. Kenya to the crystal clear waters of the Indian Ocean.
              </p>
            </div>
            <Link to="/parks" className="mt-6 md:mt-0 text-emerald-400 font-bold flex items-center hover:text-emerald-300 transition-colors">
              View All Parks <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: 'Amboseli', img: 'https://picsum.photos/id/1020/800/600', tag: 'Savannah' },
              { name: 'Mt. Kenya', img: 'https://picsum.photos/id/1036/800/600', tag: 'Mountain' },
              { name: 'Watamu', img: 'https://picsum.photos/id/1053/800/600', tag: 'Marine' },
            ].map((park) => (
              <div key={park.name} className="group relative overflow-hidden rounded-2xl aspect-[4/3] cursor-pointer">
                <img 
                  src={park.img} 
                  alt={park.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60"></div>
                <div className="absolute bottom-0 left-0 p-6">
                  <span className="bg-emerald-600 text-[10px] uppercase tracking-widest font-bold px-2 py-1 rounded mb-2 inline-block">
                    {park.tag}
                  </span>
                  <h3 className="text-2xl font-bold">{park.name} National Park</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
