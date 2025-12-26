
import React, { useState } from 'react';
import { getCreativeInspiration } from '../services/geminiService';

const Muse: React.FC = () => {
  const [keyword, setKeyword] = useState('');
  const [inspiration, setInspiration] = useState('');
  const [loading, setLoading] = useState(false);

  const handleInspire = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!keyword.trim()) return;
    setLoading(true);
    const result = await getCreativeInspiration(keyword);
    setInspiration(result || '');
    setLoading(false);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-serif-elegant">The Digital Muse</h2>
        <p className="text-gray-500 max-w-lg mx-auto italic">
          When the ink runs dry or the canvas feels empty, ask the muse for a spark.
        </p>
      </div>

      <form onSubmit={handleInspire} className="flex gap-4">
        <input 
          type="text" 
          placeholder="Enter a mood, color, or word..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          className="flex-1 bg-white border-b-2 border-gray-200 py-3 px-4 focus:outline-none focus:border-black transition-colors"
        />
        <button 
          disabled={loading}
          className="bg-black text-white px-8 py-3 uppercase text-xs tracking-[0.2em] hover:bg-gray-800 transition-colors disabled:bg-gray-400"
        >
          {loading ? 'Consulting...' : 'Inspire Me'}
        </button>
      </form>

      {inspiration && (
        <div className="bg-white p-12 shadow-sm border border-gray-100 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="font-serif-classic text-2xl leading-relaxed text-gray-800 whitespace-pre-wrap">
            {inspiration}
          </div>
          <div className="mt-8 pt-8 border-t border-gray-50 flex justify-end italic text-sm text-gray-400">
            — Whispered by the Gemini Muse
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        <div className="p-6 border border-gray-200 bg-white/50">
            <h4 className="text-[10px] uppercase tracking-widest text-gray-400 mb-2">Prompt 1</h4>
            <p className="text-sm italic text-gray-600">"A silent train ride through a blue desert."</p>
        </div>
        <div className="p-6 border border-gray-200 bg-white/50">
            <h4 className="text-[10px] uppercase tracking-widest text-gray-400 mb-2">Prompt 2</h4>
            <p className="text-sm italic text-gray-600">"The texture of a forgotten apology."</p>
        </div>
      </div>
    </div>
  );
};

export default Muse;
