
import React, { useState } from 'react';
import { MapPin, Info, PawPrint, Mountain, Waves, TreePine } from 'lucide-react';

const LOCATIONS = [
  {
    id: 'amboseli',
    name: 'Amboseli National Park',
    type: 'Savannah',
    x: 65, y: 75,
    wildlife: ['African Elephant', 'Lion', 'Cheetah', 'Cape Buffalo'],
    description: 'Famed for giant elephant herds and the stunning backdrop of Mt. Kilimanjaro.',
    color: 'bg-amber-500'
  },
  {
    id: 'tsavo',
    name: 'Tsavo National Park',
    type: 'Savannah',
    x: 75, y: 80,
    wildlife: ['Red Elephant', 'Black Rhino', 'Hippo', 'Leopard'],
    description: 'One of the largest parks in the world, split into East and West by the railway.',
    color: 'bg-orange-500'
  },
  {
    id: 'mtkenya',
    name: 'Mt. Kenya National Park',
    type: 'Mountain',
    x: 58, y: 55,
    wildlife: ['Giant Forest Hog', 'Sunni Antelope', 'Golden Cat'],
    description: 'A hiker’s paradise with unique high-altitude flora and snowy peaks.',
    color: 'bg-emerald-600'
  },
  {
    id: 'nakuru',
    name: 'Lake Nakuru National Park',
    type: 'Savannah',
    x: 48, y: 58,
    wildlife: ['Flamingos', 'White Rhino', 'Rothschild Giraffe'],
    description: 'World-famous for its pink flamingos and as a sanctuary for rhinos.',
    color: 'bg-blue-400'
  },
  {
    id: 'watamu',
    name: 'Malindi/Watamu Marine Park',
    type: 'Marine',
    x: 85, y: 85,
    wildlife: ['Green Turtle', 'Dolphin', 'Manta Ray', 'Whale Shark'],
    description: 'Pristine coral reefs and white sands along the warm Indian Ocean coast.',
    color: 'bg-cyan-500'
  },
  {
    id: 'aberdare',
    name: 'Aberdare National Park',
    type: 'Forest',
    x: 55, y: 58,
    wildlife: ['Bongo Antelope', 'Black Serval', 'Sykes Monkey'],
    description: 'Mystical high-altitude forest with waterfalls and ancient moorlands.',
    color: 'bg-green-700'
  }
];

const InteractiveMap: React.FC = () => {
  const [activeLocation, setActiveLocation] = useState(LOCATIONS[0]);

  const getIcon = (type: string) => {
    switch (type) {
      case 'Mountain': return <Mountain className="h-4 w-4" />;
      case 'Marine': return <Waves className="h-4 w-4" />;
      case 'Forest': return <TreePine className="h-4 w-4" />;
      default: return <PawPrint className="h-4 w-4" />;
    }
  };

  return (
    <div className="bg-stone-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4">
        <header className="mb-12">
          <h1 className="text-4xl font-bold mb-4">Explore Our Sanctuary</h1>
          <p className="text-stone-600 max-w-2xl">
            Click on the map markers to discover the unique wildlife and breathtaking landscapes of Kenya's premier conservation areas.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Map Container */}
          <div className="lg:col-span-8 bg-white p-8 rounded-[40px] shadow-sm border border-stone-100 relative aspect-[4/5] sm:aspect-square md:aspect-video lg:aspect-square overflow-hidden">
            {/* Simple Map Representation */}
            <div className="absolute inset-0 bg-emerald-50/30 flex items-center justify-center">
              {/* Decorative Map Outline (Stylized Kenya) */}
              <div className="w-[80%] h-[80%] bg-white rounded-full opacity-20 blur-3xl"></div>
              <svg viewBox="0 0 100 100" className="w-full h-full opacity-10 fill-emerald-900 absolute inset-0 pointer-events-none p-10">
                <path d="M50,10 L70,15 L85,40 L90,70 L80,90 L60,95 L30,90 L10,70 L15,30 L30,15 Z" />
              </svg>
            </div>

            {/* Markers */}
            {LOCATIONS.map((loc) => (
              <button
                key={loc.id}
                onClick={() => setActiveLocation(loc)}
                style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
                className={`absolute group -translate-x-1/2 -translate-y-1/2 z-10 transition-all duration-300 ${
                  activeLocation.id === loc.id ? 'scale-125' : 'scale-100'
                }`}
              >
                <div className={`relative flex items-center justify-center p-3 rounded-full text-white shadow-lg transition-all ${
                  activeLocation.id === loc.id ? loc.color : 'bg-stone-800 hover:bg-stone-700'
                }`}>
                  <MapPin className="h-5 w-5" />
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-full mb-2 opacity-0 group-hover:opacity-100 transition-opacity bg-stone-900 text-white text-[10px] px-2 py-1 rounded whitespace-nowrap pointer-events-none">
                    {loc.name}
                  </div>
                </div>
              </button>
            ))}

            <div className="absolute bottom-8 left-8 flex flex-col space-y-2">
              <div className="flex items-center space-x-2 text-[10px] font-bold text-stone-400 uppercase tracking-widest">
                <div className="h-3 w-3 rounded-full bg-amber-500"></div> <span>Savannah</span>
              </div>
              <div className="flex items-center space-x-2 text-[10px] font-bold text-stone-400 uppercase tracking-widest">
                <div className="h-3 w-3 rounded-full bg-emerald-600"></div> <span>Mountain</span>
              </div>
              <div className="flex items-center space-x-2 text-[10px] font-bold text-stone-400 uppercase tracking-widest">
                <div className="h-3 w-3 rounded-full bg-cyan-500"></div> <span>Marine</span>
              </div>
            </div>
          </div>

          {/* Details Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-stone-100 animate-in fade-in slide-in-from-right-5 duration-500" key={activeLocation.id}>
              <div className="flex items-center space-x-3 mb-6">
                <div className={`p-3 rounded-xl text-white ${activeLocation.color}`}>
                  {getIcon(activeLocation.type)}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-stone-900">{activeLocation.name}</h2>
                  <span className="text-xs font-bold text-stone-400 uppercase tracking-widest">{activeLocation.type}</span>
                </div>
              </div>

              <p className="text-stone-600 leading-relaxed mb-8">
                {activeLocation.description}
              </p>

              <div className="space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-800 flex items-center">
                  <PawPrint className="h-4 w-4 mr-2" />
                  Key Wildlife Species
                </h3>
                <div className="grid grid-cols-1 gap-2">
                  {activeLocation.wildlife.map((animal) => (
                    <div key={animal} className="flex items-center p-3 bg-stone-50 rounded-xl border border-stone-100 text-stone-700 font-medium">
                      <div className="h-2 w-2 bg-emerald-500 rounded-full mr-3"></div>
                      {animal}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-10 pt-8 border-t">
                <button className="w-full py-4 bg-emerald-900 text-white rounded-2xl font-bold flex items-center justify-center hover:bg-emerald-800 transition-colors">
                  View Full Park Details
                </button>
              </div>
            </div>

            <div className="bg-amber-50 p-6 rounded-3xl border border-amber-100 flex items-start space-x-4">
              <Info className="h-6 w-6 text-amber-600 flex-shrink-0" />
              <div>
                <h4 className="font-bold text-amber-900 text-sm mb-1">Planning a trip?</h4>
                <p className="text-xs text-amber-800 leading-relaxed">
                  Park entry fees vary based on nationality (Citizens, Residents, Non-Residents). Most parks require eCitizen payment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InteractiveMap;
