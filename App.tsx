
import React, { useState, useMemo } from 'react';
import { ViewState, Category, WorkItem } from './types';
import { PORTFOLIO_DATA } from './constants';
import Navigation from './components/Navigation';
import WorkCard from './components/WorkCard';
import Muse from './components/Muse';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('home');
  const [selectedItem, setSelectedItem] = useState<WorkItem | null>(null);

  const filteredData = useMemo(() => {
    switch (view) {
      case 'literature': return PORTFOLIO_DATA.filter(i => i.category === Category.LITERATURE);
      case 'art': return PORTFOLIO_DATA.filter(i => i.category === Category.ART);
      case 'photography': return PORTFOLIO_DATA.filter(i => i.category === Category.PHOTOGRAPHY);
      default: return PORTFOLIO_DATA;
    }
  }, [view]);

  const renderContent = () => {
    if (view === 'home') {
      return (
        <div className="space-y-24">
          <section className="h-[70vh] flex flex-col items-center justify-center text-center px-6">
            <h1 className="text-6xl md:text-8xl font-serif-elegant mb-6 tracking-tighter opacity-0 animate-[fadeIn_1s_ease-out_forwards]">
              Creator of Worlds
            </h1>
            <p className="text-gray-500 max-w-xl mx-auto text-lg leading-relaxed opacity-0 animate-[fadeIn_1s_ease-out_0.3s_forwards]">
              KK is a multidisciplinary artist weaving threads of minimalist prose, 
              digital abstraction, and silent photography into a single cohesive narrative.
            </p>
            <div className="mt-12 opacity-0 animate-[fadeIn_1s_ease-out_0.6s_forwards]">
                <button 
                  onClick={() => setView('art')}
                  className="px-10 py-4 border border-black hover:bg-black hover:text-white transition-all text-xs uppercase tracking-widest"
                >
                    View Gallery
                </button>
            </div>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            <div className="col-span-full mb-8">
                <h2 className="text-xs uppercase tracking-[0.3em] text-gray-400 font-bold border-b border-gray-100 pb-4">Selected Highlights</h2>
            </div>
            {PORTFOLIO_DATA.slice(0, 3).map(item => (
              <WorkCard key={item.id} item={item} onClick={setSelectedItem} />
            ))}
          </section>
        </div>
      );
    }

    if (view === 'muse') {
        return <Muse />;
    }

    if (view === 'about') {
        return (
            <div className="max-w-4xl mx-auto py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <div className="aspect-[4/5] bg-gray-100 overflow-hidden">
                        <img src="https://picsum.photos/id/64/800/1000" alt="KK Portrait" className="w-full h-full object-cover grayscale contrast-125" />
                    </div>
                    <div className="space-y-6">
                        <h2 className="text-4xl font-serif-elegant">I capture what is left unsaid.</h2>
                        <div className="space-y-4 text-gray-600 leading-relaxed">
                            <p>Born in the spaces between traditional mediums, KK works at the intersection of text and visual representation. My practice involves stripping away the non-essential to reveal the core emotion of a subject.</p>
                            <p>Whether through a haiku, a digital brushstroke, or a lens, the goal remains the same: to find the universal in the personal.</p>
                        </div>
                        <div className="pt-8 space-y-4">
                            <h4 className="text-[10px] uppercase tracking-widest font-bold">Inquiries</h4>
                            <p className="text-sm border-b border-black pb-1 inline-block">hello@kk-sanctuary.studio</p>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
      <div className="space-y-12">
        <header className="flex flex-col md:flex-row justify-between items-baseline gap-4 border-b border-gray-100 pb-8">
            <h2 className="text-5xl font-serif-elegant capitalize">{view}</h2>
            <p className="text-gray-400 text-sm italic">Showing {filteredData.length} items</p>
        </header>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {filteredData.map(item => (
            <WorkCard key={item.id} item={item} onClick={setSelectedItem} />
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen">
      <Navigation currentView={view} setView={setView} />
      
      <main className="max-w-7xl mx-auto px-6 pt-32 pb-20">
        {renderContent()}
      </main>

      {/* Modal for Details */}
      {selectedItem && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12">
          <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" onClick={() => setSelectedItem(null)} />
          <div className="relative bg-white w-full max-w-6xl h-full max-h-[90vh] overflow-hidden flex flex-col md:flex-row shadow-2xl animate-in zoom-in-95 duration-300">
            <button 
                onClick={() => setSelectedItem(null)}
                className="absolute top-6 right-6 z-10 p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M18 6L6 18M6 6l12 12" />
                </svg>
            </button>

            <div className="md:w-3/5 h-1/2 md:h-full bg-gray-50 flex items-center justify-center overflow-hidden">
                <img 
                    src={selectedItem.imageUrl} 
                    alt={selectedItem.title} 
                    className="w-full h-full object-contain md:object-cover"
                />
            </div>

            <div className="md:w-2/5 p-8 md:p-12 overflow-y-auto no-scrollbar flex flex-col">
                <div className="mb-8">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400 block mb-2">{selectedItem.category} • {selectedItem.date}</span>
                    <h2 className="text-4xl font-serif-elegant leading-none">{selectedItem.title}</h2>
                </div>

                <div className="flex-1">
                    {selectedItem.category === Category.LITERATURE && selectedItem.content ? (
                        <div className="font-serif-classic text-lg leading-relaxed text-gray-700 whitespace-pre-line bg-gray-50 p-6 italic border-l-4 border-black">
                            {selectedItem.content}
                        </div>
                    ) : (
                        <p className="text-gray-600 leading-relaxed text-lg italic">
                            {selectedItem.description}
                        </p>
                    )}
                </div>

                <div className="mt-12 pt-8 border-t border-gray-100">
                    <div className="flex flex-wrap gap-2 mb-6">
                        {selectedItem.tags.map(tag => (
                            <span key={tag} className="text-[10px] uppercase tracking-widest text-gray-400">#{tag}</span>
                        ))}
                    </div>
                    <button className="w-full py-4 border border-black text-xs uppercase tracking-[0.2em] hover:bg-black hover:text-white transition-all">
                        Inquire about this piece
                    </button>
                </div>
            </div>
          </div>
        </div>
      )}

      <footer className="max-w-7xl mx-auto px-6 py-12 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-[0.3em] text-gray-400">
        <p>© 2024 KK Creative Studio</p>
        <div className="flex space-x-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-black transition-colors">Instagram</a>
            <a href="#" className="hover:text-black transition-colors">Behance</a>
            <a href="#" className="hover:text-black transition-colors">Medium</a>
        </div>
      </footer>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default App;
