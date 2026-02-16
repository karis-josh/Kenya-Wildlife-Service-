
import React from 'react';
import { Trophy, History, Target, TrendingUp, ArrowRight } from 'lucide-react';

const STORIES = [
  {
    title: "The Great Rhino Recovery",
    subtitle: "Bringing Back the Black Rhino from the Brink",
    narrative: "In the 1980s, poaching had decimated Kenya's black rhino population to fewer than 400 individuals. Through a centralized sanctuary model and intensified protection, KWS led a nationwide recovery strategy.",
    challenges: "Sophisticated poaching syndicates, limited genetic diversity in small populations, and the high cost of 24/7 security monitoring.",
    outcomes: "The population has more than doubled, reaching over 900 individuals. Kenya now hosts one of the largest black rhino populations in the world, with several 'Rhino Sanctuaries' established as safe havens.",
    image: "https://picsum.photos/id/1020/1200/800",
    color: "emerald"
  },
  {
    title: "Amboseli Elephant Corridors",
    subtitle: "Securing Free Passage for the Gentle Giants",
    narrative: "Expanding human settlements were cutting off ancient migration routes for Amboseli's elephants. This led to increased human-wildlife conflict and isolated gene pools.",
    challenges: "Negotiating land-use rights with local Maasai communities and securing funding to lease private land for conservation purposes.",
    outcomes: "Over 150,000 acres of migration corridors have been secured through community conservancies. Elephant populations are thriving, and crop damage reports have decreased by 60% in participating zones.",
    image: "https://picsum.photos/id/1024/1200/800",
    color: "amber"
  },
  {
    title: "Watamu Marine Sanctuary Success",
    subtitle: "Restoring the Coral Gardens of the Indian Ocean",
    narrative: "Destructive fishing practices and coral bleaching threatened one of Africa's most diverse marine ecosystems. KWS partnered with local fishermen to create 'no-take' zones.",
    challenges: "Initial resistance from fishing communities who feared for their livelihoods and the difficulty of patrolling large maritime boundaries.",
    outcomes: "Fish stocks have increased by 400% in protected areas. The resulting 'spillover effect' has actually improved catch sizes for local fishermen outside the zones, while dolphin and turtle sightings have reached record highs.",
    image: "https://picsum.photos/id/1053/1200/800",
    color: "blue"
  }
];

const SuccessStories: React.FC = () => {
  return (
    <div className="bg-stone-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4">
        <header className="text-center mb-20">
          <h1 className="text-5xl font-bold mb-6">Conservation Success Stories</h1>
          <p className="text-stone-600 max-w-2xl mx-auto text-lg leading-relaxed">
            Proof that through dedicated effort, partnership, and protection, nature can recover. These are the victories we celebrate together.
          </p>
        </header>

        <div className="space-y-32">
          {STORIES.map((story, index) => (
            <div key={index} className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`}>
              <div className="lg:w-1/2 group relative">
                <div className="overflow-hidden rounded-3xl shadow-2xl aspect-[4/3]">
                  <img 
                    src={story.image} 
                    alt={story.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className={`absolute -bottom-6 -right-6 lg:${index % 2 === 0 ? '-right-6' : '-left-6'} bg-white p-6 rounded-2xl shadow-xl flex items-center space-x-4 max-w-xs`}>
                  <div className={`bg-${story.color}-100 p-3 rounded-xl`}>
                    <Trophy className={`h-8 w-8 text-${story.color}-700`} />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase text-stone-500">Major Milestone</div>
                    <div className="font-bold text-stone-900">National Recovery Lead</div>
                  </div>
                </div>
              </div>

              <div className="lg:w-1/2 space-y-8">
                <div>
                  <h2 className="text-4xl font-bold text-stone-900 mb-2">{story.title}</h2>
                  <p className={`text-${story.color}-700 font-semibold text-lg`}>{story.subtitle}</p>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <History className="h-6 w-6 text-stone-400 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold text-stone-800 mb-1">The Narrative</h4>
                      <p className="text-stone-600 leading-relaxed">{story.narrative}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Target className="h-6 w-6 text-stone-400 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold text-stone-800 mb-1">Key Challenges</h4>
                      <p className="text-stone-600 leading-relaxed">{story.challenges}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <TrendingUp className="h-6 w-6 text-stone-400 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold text-stone-800 mb-1">Achieved Outcomes</h4>
                      <p className="text-stone-600 leading-relaxed font-medium">{story.outcomes}</p>
                    </div>
                  </div>
                </div>

                <button className={`flex items-center space-x-2 font-bold text-${story.color}-700 hover:text-${story.color}-800 transition-colors`}>
                  <span>Read Detailed Report</span>
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <section className="mt-32 py-24 bg-emerald-900 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Want to be part of the next story?</h2>
          <p className="text-emerald-100 mb-10 text-lg">
            Our successes are only possible because of international support, local community action, and passionate visitors.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-white text-emerald-900 px-8 py-4 rounded-full font-bold hover:bg-emerald-50 transition-all">
              Sponsor a Project
            </button>
            <button className="bg-emerald-700 text-white border border-emerald-500 px-8 py-4 rounded-full font-bold hover:bg-emerald-800 transition-all">
              Volunteer Opportunities
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SuccessStories;
