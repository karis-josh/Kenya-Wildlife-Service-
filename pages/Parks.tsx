
import React, { useState } from 'react';
import { MapPin, Info, ArrowUpRight } from 'lucide-react';
import { Park } from '../types';

const PARKS: Park[] = [
  {
    id: '1',
    name: 'Amboseli National Park',
    location: 'Kajiado County',
    category: 'Savannah',
    description: 'Known for its large elephant herds and views of immense Mount Kilimanjaro across the border in Tanzania.',
    image: 'https://picsum.photos/id/1020/800/600',
    highlights: ['Elephant Herds', 'Kilimanjaro Views', 'Observation Hill']
  },
  {
    id: '2',
    name: 'Tsavo West National Park',
    location: 'Taita-Taveta County',
    category: 'Savannah',
    description: 'Offering some of the most magnificent game viewing in the world, with highlights including Mzima Springs and Shetani Lava Flow.',
    image: 'https://picsum.photos/id/1024/800/600',
    highlights: ['Mzima Springs', 'Leopards', 'Shetani Lava']
  },
  {
    id: '3',
    name: 'Mount Kenya National Park',
    location: 'Central Kenya',
    category: 'Mountain',
    description: "UNESCO World Heritage site encompassing the country's highest mountain, home to unique Afro-alpine flora.",
    image: 'https://picsum.photos/id/1036/800/600',
    highlights: ['Mountain Climbing', 'Rare Orchids', 'Snowy Peaks']
  },
  {
    id: '4',
    name: 'Kisite-Mpunguti Marine Park',
    location: 'Kwale County',
    category: 'Marine',
    description: "Kenya's most famous marine park, known for its incredible coral reefs and frequent dolphin sightings.",
    image: 'https://picsum.photos/id/1053/800/600',
    highlights: ['Snorkeling', 'Dolphin Safaris', 'Coral Gardens']
  },
  {
    id: '5',
    name: 'Aberdare National Park',
    location: 'Nyeri County',
    category: 'Forest',
    description: 'Characterized by steep forested ravines and open moorland, home to the elusive Bongo antelope.',
    image: 'https://picsum.photos/id/1043/800/600',
    highlights: ['Waterfalls', 'Bongo Antelope', 'Fishing']
  },
  {
    id: '6',
    name: 'Nairobi National Park',
    location: 'Nairobi City',
    category: 'Savannah',
    description: "The world's only wildlife capital. Lions and rhinos roam against a backdrop of city skyscrapers.",
    image: 'https://picsum.photos/id/1025/800/600',
    highlights: ['Ivory Burning Site', 'Rhino Sanctuary', 'City Views']
  }
];

const Parks: React.FC = () => {
  const [filter, setFilter] = useState<Park['category'] | 'All'>('All');

  const filteredParks = filter === 'All' ? PARKS : PARKS.filter(p => p.category === filter);

  return (
    <div className="py-12 bg-stone-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <header className="mb-12">
          <h1 className="text-4xl font-bold mb-4">Parks & Reserves</h1>
          <p className="text-stone-600 max-w-2xl">
            Kenya offers a diverse range of ecosystems, from the legendary savannahs to mountainous forests and pristine marine parks.
          </p>
        </header>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-12">
          {['All', 'Savannah', 'Mountain', 'Marine', 'Forest'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat as any)}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${
                filter === cat 
                  ? 'bg-emerald-700 text-white shadow-md' 
                  : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Parks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredParks.map((park) => (
            <div key={park.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-stone-100 hover:shadow-xl transition-all duration-300 group">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={park.image} 
                  alt={park.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 backdrop-blur-sm text-emerald-800 text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-full">
                    {park.category}
                  </span>
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-stone-900 mb-1">{park.name}</h3>
                    <div className="flex items-center text-stone-500 text-sm">
                      <MapPin className="h-4 w-4 mr-1 text-emerald-600" />
                      {park.location}
                    </div>
                  </div>
                </div>
                <p className="text-stone-600 text-sm leading-relaxed mb-6">
                  {park.description}
                </p>
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-emerald-700">Top Highlights</h4>
                  <div className="flex flex-wrap gap-2">
                    {park.highlights.map(h => (
                      <span key={h} className="text-[10px] bg-emerald-50 text-emerald-700 px-2 py-1 rounded-md font-medium">
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
                <button className="mt-8 w-full py-3 bg-stone-900 text-white rounded-xl font-bold flex items-center justify-center hover:bg-emerald-800 transition-colors group">
                  Plan Visit <ArrowUpRight className="ml-2 h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Parks;
