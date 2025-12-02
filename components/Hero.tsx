import React, { useState } from 'react';
import { Search, Youtube, Loader2, Sparkles } from 'lucide-react';

interface HeroProps {
  onSearch: (query: string) => void;
  loading: boolean;
}

const Hero: React.FC<HeroProps> = ({ onSearch, loading }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
    }
  };

  return (
    <div className="relative overflow-hidden bg-yt-dark pb-16 pt-20 sm:pb-24 lg:pb-32">
      <div className="absolute inset-0 z-0">
         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-yt-red via-yt-dark to-yt-dark"></div>
      </div>
      
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex justify-center mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yt-black border border-yt-gray/20 text-sm font-medium text-gray-300">
                <Sparkles className="w-4 h-4 text-yt-red" />
                <span>AI-Powered YouTube Strategist</span>
            </div>
        </div>
        
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl mb-6">
          Analyze Competitors & <span className="text-yt-red">Predict Viral Hits</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-400 mb-10">
          Paste a video URL to get deep competitor insights, A/B title tests, niche keywords, and trending topic suggestions.
        </p>

        <form onSubmit={handleSubmit} className="mx-auto max-w-2xl relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-yt-red to-orange-600 rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative flex items-center bg-yt-black rounded-lg border border-yt-gray/30 shadow-2xl overflow-hidden">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Paste YouTube URL or enter a topic..."
              className="w-full bg-transparent px-6 py-4 text-lg text-white placeholder-gray-500 focus:outline-none focus:ring-0"
            />
            <button
              type="submit"
              disabled={loading || !query.trim()}
              className="absolute right-2 p-2 bg-yt-red hover:bg-red-600 text-white rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <Loader2 className="w-6 h-6 animate-spin" />
              ) : (
                <Search className="w-6 h-6" />
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Hero;
