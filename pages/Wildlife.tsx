
import React, { useState } from 'react';
import { Search, Info, Sparkles, Loader2 } from 'lucide-react';
import { getWildlifeInsight } from '../services/geminiService';

const ANIMALS = [
  { name: 'Lion', category: 'The Big Five', icon: '🦁' },
  { name: 'Elephant', category: 'The Big Five', icon: '🐘' },
  { name: 'Rhino', category: 'The Big Five', icon: '🦏' },
  { name: 'Leopard', category: 'The Big Five', icon: '🐆' },
  { name: 'Buffalo', category: 'The Big Five', icon: '🐃' },
  { name: 'Cheetah', category: 'Predators', icon: '🐆' },
  { name: 'Giraffe', category: 'Herbivores', icon: '🦒' },
  { name: 'Zebra', category: 'Herbivores', icon: '🦓' },
  { name: 'Flamingo', category: 'Birds', icon: '🦩' },
];

const WildlifePage: React.FC = () => {
  const [selectedAnimal, setSelectedAnimal] = useState<string | null>(null);
  const [insight, setInsight] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchInsight = async (animal: string) => {
    setSelectedAnimal(animal);
    setLoading(true);
    try {
      const result = await getWildlifeInsight(animal);
      setInsight(result || "Unable to load information at this time.");
    } catch (error) {
      console.error(error);
      setInsight("Error connecting to the Wildlife Knowledge Base.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-stone-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4">
        <header className="mb-12 text-center">
          <h1 className="text-4xl font-bold mb-4">Kenya's Wildlife Heritage</h1>
          <p className="text-stone-600 max-w-2xl mx-auto">
            Explore the magnificent creatures that call Kenya home. Use our AI-powered guide to learn more about their conservation and ecosystem roles.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Animal Selection Grid */}
          <div className="lg:col-span-4 space-y-6">
            <h2 className="text-xl font-bold flex items-center">
              <Search className="h-5 w-5 mr-2 text-emerald-600" />
              Select an Animal
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {ANIMALS.map((animal) => (
                <button
                  key={animal.name}
                  onClick={() => fetchInsight(animal.name)}
                  className={`p-4 rounded-2xl border text-left transition-all flex flex-col items-center justify-center space-y-2 ${
                    selectedAnimal === animal.name
                      ? 'bg-emerald-700 border-emerald-800 text-white shadow-lg'
                      : 'bg-white border-stone-200 hover:border-emerald-500 hover:shadow-md text-stone-800'
                  }`}
                >
                  <span className="text-3xl">{animal.icon}</span>
                  <span className="font-semibold text-sm">{animal.name}</span>
                </button>
              ))}
            </div>
            
            <div className="bg-amber-50 border border-amber-100 p-6 rounded-2xl mt-8">
              <h3 className="font-bold text-amber-900 mb-2 flex items-center">
                <Info className="h-4 w-4 mr-2" />
                Did you know?
              </h3>
              <p className="text-sm text-amber-800 leading-relaxed">
                Kenya is home to over 1,100 species of birds and over 350 species of mammals. Conservation is vital for our future.
              </p>
            </div>
          </div>

          {/* AI Insight Panel */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-3xl p-8 min-h-[500px] shadow-sm border border-stone-100 flex flex-col">
              {!selectedAnimal ? (
                <div className="flex-grow flex flex-col items-center justify-center text-stone-400 space-y-4">
                  <div className="bg-stone-100 p-6 rounded-full">
                    <Sparkles className="h-12 w-12" />
                  </div>
                  <p className="text-lg">Select an animal to reveal AI-powered insights</p>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b pb-6">
                    <h2 className="text-3xl font-bold text-emerald-900">{selectedAnimal} Profile</h2>
                    <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full flex items-center">
                      <Sparkles className="h-3 w-3 mr-1" />
                      Gemini Powered
                    </span>
                  </div>

                  {loading ? (
                    <div className="flex-grow flex flex-col items-center justify-center py-20">
                      <Loader2 className="h-12 w-12 animate-spin text-emerald-600 mb-4" />
                      <p className="text-stone-500 font-medium">Gathering insights from conservation records...</p>
                    </div>
                  ) : (
                    <div className="prose prose-emerald max-w-none">
                      <div className="whitespace-pre-wrap text-stone-700 leading-loose text-lg font-light">
                        {insight}
                      </div>
                      
                      <div className="mt-12 pt-8 border-t flex flex-col sm:flex-row gap-6">
                        <div className="flex-1 bg-emerald-50 p-4 rounded-xl">
                          <h4 className="font-bold text-emerald-900 text-sm uppercase mb-2">Conservation Priority</h4>
                          <p className="text-emerald-800 text-sm">Critical for local ecosystem balance and tourism revenue.</p>
                        </div>
                        <div className="flex-1 bg-stone-900 p-4 rounded-xl text-white">
                          <h4 className="font-bold text-emerald-400 text-sm uppercase mb-2">How to Help</h4>
                          <p className="text-stone-300 text-sm">Support KWS anti-poaching and community scout programs.</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WildlifePage;
