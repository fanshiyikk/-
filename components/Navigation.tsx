
import React from 'react';
import { ViewState } from '../types';

interface NavigationProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentView, setView }) => {
  const navItems: { label: string; view: ViewState }[] = [
    { label: 'Home', view: 'home' },
    { label: 'Literature', view: 'literature' },
    { label: 'Art', view: 'art' },
    { label: 'Photography', view: 'photography' },
    { label: 'Muse', view: 'muse' },
    { label: 'About', view: 'about' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <button 
          onClick={() => setView('home')}
          className="text-2xl font-serif-elegant tracking-tighter hover:opacity-70 transition-opacity"
        >
          KK.
        </button>
        
        <div className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <button
              key={item.view}
              onClick={() => setView(item.view)}
              className={`text-sm uppercase tracking-widest transition-all ${
                currentView === item.view 
                  ? 'text-black font-semibold' 
                  : 'text-gray-400 hover:text-black'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Mobile menu trigger could go here, but focusing on clean desktop first */}
        <div className="md:hidden">
            <select 
                value={currentView} 
                onChange={(e) => setView(e.target.value as ViewState)}
                className="bg-transparent text-sm border-none focus:ring-0 uppercase tracking-widest font-semibold"
            >
                {navItems.map(item => (
                    <option key={item.view} value={item.view}>{item.label}</option>
                ))}
            </select>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
