import React, { useState } from 'react';
import Hero from './components/Hero';
import ResultsGrid from './components/ResultsGrid';
import { analyzeSEO } from './services/geminiService';
import { SEOResult } from './types';
import { AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SEOResult | null>(null);

  const handleSearch = async (query: string) => {
    setLoading(true);
    setError(null);
    setResult(null);
    
    try {
      const data = await analyzeSEO(query);
      setResult(data);
    } catch (err: any) {
      setError(err.message || "Failed to analyze. Please check your API key or try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-yt-dark font-sans text-gray-100">
      <Hero onSearch={handleSearch} loading={loading} />

      {error && (
        <div className="max-w-3xl mx-auto mt-8 px-4">
          <div className="bg-red-900/20 border border-red-500/50 p-4 rounded-lg flex items-center gap-3 text-red-200">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <p>{error}</p>
          </div>
        </div>
      )}

      {loading && !result && (
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
           <div className="animate-pulse space-y-8">
             <div className="h-8 bg-yt-black rounded w-1/3 mx-auto"></div>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="h-64 bg-yt-black rounded-xl"></div>
                <div className="h-64 bg-yt-black rounded-xl col-span-2"></div>
             </div>
             <div className="h-96 bg-yt-black rounded-xl"></div>
           </div>
           <p className="mt-8 text-gray-500">Analyzing keywords, trends, and competitors...</p>
        </div>
      )}

      {result && (
        <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
          <ResultsGrid data={result} />
        </div>
      )}
      
      <footer className="border-t border-yt-gray/10 mt-20 py-8 text-center text-gray-600 text-sm">
        <p>© {new Date().getFullYear()} TubeRank Engine. Built with React & Gemini.</p>
      </footer>
    </div>
  );
};

export default App;