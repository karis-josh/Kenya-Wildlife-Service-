
import React from 'react';
import { ShieldAlert, Heart, Sprout, Globe, Zap, HeartHandshake } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Conservation: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative py-24 bg-emerald-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-bold mb-6">Guardians of the Wild</h1>
            <p className="text-xl text-emerald-100 leading-relaxed mb-8">
              We work tirelessly across Kenya to protect wildlife habitats, combat poaching, and empower local communities to coexist with nature.
            </p>
            <button 
              onClick={() => navigate('/feedback')}
              className="bg-white text-emerald-900 font-bold px-8 py-4 rounded-full hover:bg-emerald-50 transition-colors"
            >
              Get Involved
            </button>
          </div>
        </div>
        <div className="absolute bottom-0 right-0 opacity-10 hidden lg:block">
          <Globe className="h-96 w-96 -mr-20 -mb-20" />
        </div>
      </section>

      {/* Initiatives */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Current Strategic Focus</h2>
            <div className="w-24 h-1 bg-emerald-600 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="group bg-stone-50 p-10 rounded-3xl hover:bg-emerald-700 hover:text-white transition-all duration-500">
              <div className="bg-emerald-600 p-4 rounded-2xl w-fit mb-6 text-white group-hover:bg-white group-hover:text-emerald-700 transition-colors">
                <ShieldAlert className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Anti-Poaching Operations</h3>
              <p className="text-stone-600 leading-relaxed mb-6 group-hover:text-emerald-50">
                Deploying advanced technology like GPS collars, drones, and canine units to protect vulnerable species from organized poaching syndicates.
              </p>
              <ul className="space-y-2 text-sm font-medium">
                <li className="flex items-center"><Zap className="h-4 w-4 mr-2" /> 24/7 Ranger Patrols</li>
                <li className="flex items-center"><Zap className="h-4 w-4 mr-2" /> Drone Surveillance</li>
              </ul>
            </div>

            <div className="group bg-stone-50 p-10 rounded-3xl hover:bg-emerald-700 hover:text-white transition-all duration-500">
              <div className="bg-emerald-600 p-4 rounded-2xl w-fit mb-6 text-white group-hover:bg-white group-hover:text-emerald-700 transition-colors">
                <HeartHandshake className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Community Partnership</h3>
              <p className="text-stone-600 leading-relaxed mb-6 group-hover:text-emerald-50">
                Involving local communities in conservation through benefit-sharing, education, and addressing human-wildlife conflict.
              </p>
              <ul className="space-y-2 text-sm font-medium">
                <li className="flex items-center"><Zap className="h-4 w-4 mr-2" /> Sustainable Livelihoods</li>
                <li className="flex items-center"><Zap className="h-4 w-4 mr-2" /> Education Bursaries</li>
              </ul>
            </div>

            <div className="group bg-stone-50 p-10 rounded-3xl hover:bg-emerald-700 hover:text-white transition-all duration-500">
              <div className="bg-emerald-600 p-4 rounded-2xl w-fit mb-6 text-white group-hover:bg-white group-hover:text-emerald-700 transition-colors">
                <Sprout className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Habitat Restoration</h3>
              <p className="text-stone-600 leading-relaxed mb-6 group-hover:text-emerald-50">
                Reclaiming encroachment areas and rehabilitating degraded landscapes to ensure viable ecosystems for wildlife.
              </p>
              <ul className="space-y-2 text-sm font-medium">
                <li className="flex items-center"><Zap className="h-4 w-4 mr-2" /> Reforestation Projects</li>
                <li className="flex items-center"><Zap className="h-4 w-4 mr-2" /> Water Source Security</li>
              </ul>
            </div>

            <div className="group bg-stone-50 p-10 rounded-3xl hover:bg-emerald-700 hover:text-white transition-all duration-500">
              <div className="bg-emerald-600 p-4 rounded-2xl w-fit mb-6 text-white group-hover:bg-white group-hover:text-emerald-700 transition-colors">
                <Heart className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Species Recovery</h3>
              <p className="text-stone-600 leading-relaxed mb-6 group-hover:text-emerald-50">
                Specific breeding and monitoring programs for endangered species like the Black Rhino and Hirola antelope.
              </p>
              <ul className="space-y-2 text-sm font-medium">
                <li className="flex items-center"><Zap className="h-4 w-4 mr-2" /> Specialized Breeding</li>
                <li className="flex items-center"><Zap className="h-4 w-4 mr-2" /> Monitoring & Research</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-stone-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-8">Ready to make a difference?</h2>
          <p className="text-lg text-stone-600 mb-10">
            Whether you're a visitor, a local citizen, or an international supporter, your contribution helps us maintain the majesty of Kenya's wild.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button 
              onClick={() => navigate('/feedback')}
              className="bg-emerald-700 text-white px-10 py-4 rounded-full font-bold hover:bg-emerald-800 transition-all shadow-lg"
            >
              Partner With Us
            </button>
            <button 
              onClick={() => navigate('/feedback')}
              className="bg-white text-emerald-800 border-2 border-emerald-700 px-10 py-4 rounded-full font-bold hover:bg-emerald-50 transition-all"
            >
              Become a Volunteer
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Conservation;
