import React, { useState } from 'react';
import { SEOResult } from '../types';
import { 
  Trophy, Tag, Hash, Type, Image, Target, 
  TrendingUp, Users, FileText, Copy, Check, 
  BarChart2, SplitSquareHorizontal, Palette,
  Zap, Eye, ThumbsUp, MessageSquare, PlayCircle,
  AlertTriangle, ArrowUpRight, Activity, FileJson
} from 'lucide-react';

interface ResultsGridProps {
  data: SEOResult;
}

const Card: React.FC<{ children: React.ReactNode; className?: string; title: string; icon: React.ReactNode }> = ({ children, className = '', title, icon }) => (
  <div className={`bg-yt-black border border-yt-gray/20 rounded-xl overflow-hidden shadow-lg ${className}`}>
    <div className="px-6 py-4 border-b border-yt-gray/10 flex items-center gap-3 bg-yt-black/50">
      <div className="p-2 bg-yt-red/10 rounded-lg text-yt-red">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-white">{title}</h3>
    </div>
    <div className="p-6">
      {children}
    </div>
  </div>
);

const CopyButton: React.FC<{ text: string }> = ({ text }) => {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  
  return (
    <button onClick={handleCopy} className="text-xs flex items-center gap-1 text-gray-400 hover:text-white transition-colors bg-yt-gray/10 hover:bg-yt-gray/30 px-2 py-1 rounded">
      {copied ? <Check className="w-3 h-3 text-green-500" /> : <Copy className="w-3 h-3" />}
      {copied ? 'Copied' : 'Copy'}
    </button>
  );
};

const ScoreGauge: React.FC<{ score: number; label?: string }> = ({ score, label }) => {
  const radius = 30;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;
  
  let color = 'text-red-500';
  if (score >= 70) color = 'text-green-500';
  else if (score >= 40) color = 'text-yellow-500';

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-20 h-20 flex items-center justify-center">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            className="text-gray-800"
            strokeWidth="6"
            stroke="currentColor"
            fill="transparent"
            r={radius}
            cx="50%"
            cy="50%"
          />
          <circle
            className={`${color} transition-all duration-1000 ease-out`}
            strokeWidth="6"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            stroke="currentColor"
            fill="transparent"
            r={radius}
            cx="50%"
            cy="50%"
          />
        </svg>
        <span className={`absolute text-lg font-bold ${color}`}>{score}</span>
      </div>
      {label && <span className="text-xs text-gray-400 mt-1">{label}</span>}
    </div>
  );
};

const ResultsGrid: React.FC<ResultsGridProps> = ({ data }) => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      {/* Video Context Header */}
      <div className="mb-8 bg-yt-dark border border-yt-gray/30 rounded-xl p-6 flex flex-col md:flex-row gap-6 items-start">
         <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2 py-1 bg-red-600 text-white text-[10px] uppercase font-bold tracking-widest rounded">Target Video</span>
              <span className="text-gray-400 text-xs uppercase tracking-wide">{data.niche.name} ({Math.round(data.niche.confidence * 100)}% match)</span>
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">{data.video.title}</h2>
            <div className="flex gap-4 text-sm text-gray-400">
               <span className="flex items-center gap-1"><Eye className="w-4 h-4" /> {data.video.stats.views.toLocaleString()}</span>
               {data.video.stats.likes && <span className="flex items-center gap-1"><ThumbsUp className="w-4 h-4" /> {data.video.stats.likes.toLocaleString()}</span>}
               <span className="flex items-center gap-1"><PlayCircle className="w-4 h-4" /> {data.video.channel}</span>
            </div>
         </div>
         <div className="flex items-center gap-6 bg-yt-black/30 p-4 rounded-lg border border-yt-gray/10">
            <ScoreGauge score={data.seo_score.score} label="SEO Score" />
            <div className="text-sm space-y-1">
              {data.seo_score.top_actions.slice(0,3).map((action, i) => (
                <div key={i} className="flex items-center gap-2 text-gray-300">
                  <AlertTriangle className="w-3 h-3 text-yellow-500" />
                  <span className="truncate max-w-[200px]">{action}</span>
                </div>
              ))}
            </div>
         </div>
      </div>

      {/* Extracted Metadata Card (New Feature) */}
      <div className="mb-8">
        <Card title="Extracted Video Metadata" icon={<FileJson className="w-5 h-5"/>}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <div className="mb-4">
                        <div className="flex justify-between items-center mb-1">
                             <label className="text-xs text-gray-500 uppercase font-bold">Full Title</label>
                             <CopyButton text={data.video.title} />
                        </div>
                        <div className="bg-yt-dark p-3 rounded border border-yt-gray/20 text-sm text-gray-300">
                            {data.video.title}
                        </div>
                    </div>
                    <div>
                        <div className="flex justify-between items-center mb-1">
                             <label className="text-xs text-gray-500 uppercase font-bold">Extracted Tags ({data.video.tags.length})</label>
                             <CopyButton text={data.video.tags.join(', ')} />
                        </div>
                        <div className="flex flex-wrap gap-1.5 p-3 bg-yt-dark rounded border border-yt-gray/20 min-h-[80px] content-start">
                            {data.video.tags.map((tag, i) => (
                                <span key={i} className="text-[11px] bg-yt-gray/20 text-gray-400 px-2 py-1 rounded hover:bg-yt-red/10 hover:text-yt-red transition-colors">#{tag}</span>
                            ))}
                        </div>
                    </div>
                </div>
                <div>
                    <div className="flex justify-between items-center mb-1">
                         <label className="text-xs text-gray-500 uppercase font-bold">Description</label>
                         <CopyButton text={data.video.description} />
                    </div>
                    <div className="bg-yt-dark p-3 rounded border border-yt-gray/20 h-[200px] overflow-y-auto custom-scrollbar">
                        <p className="text-xs text-gray-400 whitespace-pre-wrap leading-relaxed">{data.video.description}</p>
                    </div>
                </div>
            </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        
        {/* A/B Testing Card */}
        <Card title="A/B Title Testing" icon={<SplitSquareHorizontal className="w-5 h-5" />} className="lg:col-span-2">
           <div className="flex flex-col md:flex-row gap-6 items-stretch h-full">
              <div className="flex-1 space-y-4">
                 <div className={`p-4 rounded-xl border-2 transition-all relative ${data.ab_test.predicted_winner === 'A' ? 'bg-green-900/10 border-green-500/50' : 'bg-gray-800/30 border-transparent opacity-60'}`}>
                    {data.ab_test.predicted_winner === 'A' && (
                      <div className="absolute -top-3 left-4 bg-green-500 text-black text-xs font-bold px-2 py-1 rounded shadow-lg flex items-center gap-1">
                        <Trophy className="w-3 h-3" /> WINNER ({data.ab_test.confidence_percent}%)
                      </div>
                    )}
                    <span className="text-xs font-bold text-gray-500 uppercase mb-1 block">Option A</span>
                    <p className="text-lg font-medium text-white">{data.ab_test.title_a}</p>
                 </div>

                 <div className={`p-4 rounded-xl border-2 transition-all relative ${data.ab_test.predicted_winner === 'B' ? 'bg-green-900/10 border-green-500/50' : 'bg-gray-800/30 border-transparent opacity-60'}`}>
                    {data.ab_test.predicted_winner === 'B' && (
                      <div className="absolute -top-3 left-4 bg-green-500 text-black text-xs font-bold px-2 py-1 rounded shadow-lg flex items-center gap-1">
                        <Trophy className="w-3 h-3" /> WINNER ({data.ab_test.confidence_percent}%)
                      </div>
                    )}
                    <span className="text-xs font-bold text-gray-500 uppercase mb-1 block">Option B</span>
                    <p className="text-lg font-medium text-white">{data.ab_test.title_b}</p>
                 </div>
              </div>

              <div className="md:w-1/3 bg-yt-gray/10 rounded-xl p-4 border border-yt-gray/20 flex flex-col justify-center">
                 <h4 className="text-sm font-bold text-gray-300 mb-2 flex items-center gap-2">
                   <Zap className="w-4 h-4 text-yellow-500" /> AI Reasoning
                 </h4>
                 <p className="text-sm text-gray-400 leading-relaxed italic">
                   "{data.ab_test.reason}"
                 </p>
              </div>
           </div>
        </Card>

        {/* CTR Analysis */}
        <Card title="CTR Prediction" icon={<BarChart2 className="w-5 h-5" />} className="lg:col-span-1">
          <div className="flex flex-col items-center justify-center h-full space-y-6">
             <div className="text-center">
               <span className="text-xs text-gray-500 uppercase tracking-widest mb-2 block">Current Title Score</span>
               <ScoreGauge score={data.ctr_analysis.current.predicted_ctr_score} />
               <span className={`inline-block mt-2 px-3 py-1 rounded text-xs font-bold uppercase ${
                 data.ctr_analysis.current.label === 'High' ? 'bg-green-500/20 text-green-400' : 
                 data.ctr_analysis.current.label === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-red-500/20 text-red-400'
               }`}>
                 {data.ctr_analysis.current.label} Potential
               </span>
             </div>
             
             <div className="w-full space-y-2">
               <h5 className="text-xs font-semibold text-gray-400 uppercase">Analysis</h5>
               <ul className="space-y-2">
                 {data.ctr_analysis.current.ctr_explanation.map((exp, i) => (
                   <li key={i} className="text-xs text-gray-400 flex items-start gap-2 bg-yt-dark p-2 rounded">
                     <span className="w-1 h-1 rounded-full bg-blue-500 mt-1.5 shrink-0"></span>
                     {exp}
                   </li>
                 ))}
               </ul>
             </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
         {/* Keywords Column */}
         <Card title="Niche Keyword Strategy" icon={<Users className="w-5 h-5" />} className="lg:col-span-1 row-span-2">
            <div className="space-y-6 max-h-[800px] overflow-y-auto pr-2 custom-scrollbar">
               {['short', 'long'].map((type) => (
                 <div key={type}>
                   <h5 className="text-sm font-semibold text-gray-300 mb-3 flex justify-between items-center capitalize">
                     {type}-Tail Keywords
                   </h5>
                   <div className="flex flex-wrap gap-2">
                     {data.keywords.filter(k => k.type === type).map((k, i) => (
                       <div key={i} className="group relative">
                          <span className={`px-2 py-1.5 rounded text-xs border cursor-help ${
                            k.competition === 'high' ? 'bg-red-900/10 border-red-900/30 text-red-400' :
                            k.competition === 'medium' ? 'bg-yellow-900/10 border-yellow-900/30 text-yellow-400' :
                            'bg-green-900/10 border-green-900/30 text-green-400'
                          }`}>
                            {k.text}
                          </span>
                          <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max px-2 py-1 bg-black text-white text-[10px] rounded opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none">
                            {k.intent} intent • {k.competition} comp
                          </span>
                       </div>
                     ))}
                   </div>
                 </div>
               ))}
            </div>
         </Card>

         {/* Competitor Analysis */}
         <Card title="Deep Competitor Analysis" icon={<Activity className="w-5 h-5" />} className="lg:col-span-2">
             <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div className="bg-yt-dark p-4 rounded-lg border border-yt-gray/20">
                    <h4 className="text-sm font-bold text-gray-200 mb-2">Growth Gap Analysis</h4>
                    <p className="text-xs text-gray-400 mb-3">{data.competitor_insight.summary}</p>
                    <div className="flex items-center gap-2 text-xs text-green-400 bg-green-900/10 px-2 py-1 rounded w-fit">
                        <TrendingUp className="w-3 h-3" />
                        {data.competitor_insight.view_velocity_comparison}
                    </div>
                 </div>
                 <div className="bg-yt-dark p-4 rounded-lg border border-yt-gray/20">
                    <h4 className="text-sm font-bold text-gray-200 mb-2">Missing Opportunities</h4>
                    <ul className="space-y-1">
                        {data.competitor_insight.missing_opportunities.map((opp, i) => (
                            <li key={i} className="text-xs text-gray-400 flex items-start gap-2">
                                <span className="text-yt-red mt-0.5">•</span> {opp}
                            </li>
                        ))}
                    </ul>
                 </div>
             </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="text-xs text-gray-500 border-b border-yt-gray/20">
                    <th className="py-3 px-2 font-medium uppercase w-[35%]">Video Info</th>
                    <th className="py-3 px-2 font-medium uppercase w-[20%]">Growth Rate</th>
                    <th className="py-3 px-2 font-medium uppercase w-[15%]">Eng. Rate</th>
                    <th className="py-3 px-2 font-medium uppercase w-[30%]">Extracted Data (Tags/Desc)</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {data.competitors.slice(0, 5).map((comp, i) => (
                    <tr key={i} className="border-b border-yt-gray/10 hover:bg-yt-gray/5 transition-colors align-top">
                      <td className="py-3 px-2">
                        <div className="font-medium text-white truncate max-w-[200px]" title={comp.title}>{comp.title}</div>
                        <div className="text-xs text-gray-400 mt-1">{comp.channel} • {comp.duration}</div>
                        <a href={comp.url} target="_blank" rel="noopener noreferrer" className="text-[10px] text-blue-400 hover:underline mt-1 inline-block">View Video</a>
                      </td>
                      <td className="py-3 px-2 text-gray-300">
                         <div className="flex items-center gap-1">
                             <ArrowUpRight className="w-3 h-3 text-green-500" />
                             {comp.growth_rate}
                         </div>
                         <div className="text-[10px] text-gray-500 mt-0.5">{comp.views.toLocaleString()} total</div>
                      </td>
                       <td className="py-3 px-2">
                         {comp.engagement_rate && (
                            <div className="flex items-center gap-2">
                                <span className="text-gray-300">{comp.engagement_rate}%</span>
                                <div className="w-12 h-1 bg-gray-700 rounded-full overflow-hidden hidden sm:block">
                                    <div className="h-full bg-blue-500" style={{ width: `${Math.min(comp.engagement_rate * 10, 100)}%` }}></div>
                                </div>
                            </div>
                         )}
                      </td>
                      <td className="py-3 px-2">
                         <div className="space-y-2">
                            {/* Extracted Tags for Competitor */}
                            <div className="flex flex-wrap gap-1">
                              {comp.tags.slice(0, 4).map((tag, t) => (
                                <span key={t} className="text-[9px] bg-gray-800 text-gray-400 px-1.5 rounded">{tag}</span>
                              ))}
                              {comp.tags.length > 4 && <span className="text-[9px] text-gray-500">+{comp.tags.length - 4}</span>}
                            </div>
                            {/* Extracted Description Snippet */}
                            <div className="text-[10px] text-gray-500 italic border-l-2 border-gray-700 pl-2">
                                "{comp.description.slice(0, 60)}..."
                            </div>
                         </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
         </Card>

         {/* Trending Topics */}
         <Card title="Trending Now" icon={<TrendingUp className="w-5 h-5" />} className="lg:col-span-2">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {data.trending_topics.map((trend, i) => (
                  <div key={i} className="bg-gradient-to-br from-purple-900/10 to-yt-dark p-4 rounded-lg border border-purple-500/20">
                     <div className="flex items-start justify-between mb-2">
                       <h4 className="font-bold text-gray-200 text-sm">{trend.topic}</h4>
                       <TrendingUp className="w-3 h-3 text-purple-400" />
                     </div>
                     <p className="text-xs text-gray-400 mb-2"><span className="text-purple-400 font-semibold">Why:</span> {trend.why_trending}</p>
                     <div className="bg-yt-black/40 p-2 rounded text-xs text-gray-300 italic border-l-2 border-purple-500">
                        Hook: "{trend.suggested_angle}"
                     </div>
                  </div>
                ))}
             </div>
         </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
         {/* Titles */}
         <Card title="Viral Title Suggestions" icon={<Type className="w-5 h-5" />}>
            <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
               {data.titles.suggestions.map((item, i) => (
                 <div key={i} className="group flex items-center justify-between gap-3 p-3 bg-yt-dark rounded-lg border border-yt-gray/20 hover:border-yt-red/50 transition-colors">
                    <span className="text-sm text-gray-200">{item.title}</span>
                    <div className="flex items-center gap-3 shrink-0">
                       <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                         item.ctr_label === 'High' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                       }`}>
                         {item.predicted_ctr_score} CTR
                       </span>
                       <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                         <CopyButton text={item.title} />
                       </div>
                    </div>
                 </div>
               ))}
            </div>
         </Card>

         {/* Thumbnail Strategy */}
         <Card title="Thumbnail Strategy" icon={<Image className="w-5 h-5" />}>
            <div className="space-y-4">
               <div className="flex gap-2 text-sm text-gray-300">
                  <span className="font-semibold text-yt-red">Colors:</span> 
                  <div className="flex gap-2">
                    {data.thumbnail_analysis.dominant_colors.map((c, i) => (
                      <span key={i} className="px-2 py-0.5 bg-gray-800 rounded text-xs">{c}</span>
                    ))}
                  </div>
               </div>
               
               <div className="grid gap-3">
                 {data.thumbnail_analysis.suggestions.map((sugg, i) => (
                   <div key={i} className="flex items-start gap-2 text-sm text-gray-400">
                     <Palette className="w-4 h-4 text-gray-500 shrink-0 mt-0.5" />
                     {sugg}
                   </div>
                 ))}
               </div>

               {data.thumbnail_analysis.readability_score !== null && (
                 <div className="mt-4 pt-4 border-t border-yt-gray/10">
                   <div className="flex justify-between items-center mb-1">
                     <span className="text-xs text-gray-500">Predicted Readability Score</span>
                     <span className="text-xs font-bold text-white">{data.thumbnail_analysis.readability_score}/100</span>
                   </div>
                   <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
                     <div className="h-full bg-blue-500" style={{ width: `${data.thumbnail_analysis.readability_score}%` }}></div>
                   </div>
                 </div>
               )}
            </div>
         </Card>
      </div>

      {/* Description & Hashtags */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         <Card title="Descriptions" icon={<FileText className="w-5 h-5" />} className="lg:col-span-2">
            <div className="flex gap-2 mb-4">
              {data.descriptions.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTab(i)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${
                    activeTab === i ? 'bg-yt-red text-white' : 'bg-yt-gray/10 text-gray-400 hover:bg-yt-gray/20'
                  }`}
                >
                  Option {i + 1}
                </button>
              ))}
            </div>
            <div className="bg-yt-dark p-4 rounded-lg border border-yt-gray/20 relative group">
               <p className="text-sm text-gray-300 whitespace-pre-line leading-relaxed">
                 {data.descriptions[activeTab].text}
               </p>
               <div className="mt-4 flex flex-wrap gap-2">
                 {data.descriptions[activeTab].hashtags.map((tag, i) => (
                   <span key={i} className="text-blue-400 text-xs">{tag}</span>
                 ))}
               </div>
               <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                 <CopyButton text={data.descriptions[activeTab].text} />
               </div>
            </div>
         </Card>

         <Card title="Hashtag Sets" icon={<Hash className="w-5 h-5" />}>
            <div className="space-y-4 h-full">
               <div>
                  <h5 className="text-xs font-bold text-red-400 uppercase mb-2">High Volume</h5>
                  <div className="flex flex-wrap gap-1.5">
                    {data.hashtags.high_competition.slice(0, 6).map((tag, i) => (
                      <span key={i} className="text-xs text-gray-400 bg-yt-dark px-1.5 py-0.5 rounded">{tag}</span>
                    ))}
                  </div>
               </div>
               <div>
                  <h5 className="text-xs font-bold text-yellow-400 uppercase mb-2">Medium Volume</h5>
                  <div className="flex flex-wrap gap-1.5">
                    {data.hashtags.medium_competition.slice(0, 6).map((tag, i) => (
                      <span key={i} className="text-xs text-gray-400 bg-yt-dark px-1.5 py-0.5 rounded">{tag}</span>
                    ))}
                  </div>
               </div>
               <div>
                  <h5 className="text-xs font-bold text-green-400 uppercase mb-2">Low Competition</h5>
                  <div className="flex flex-wrap gap-1.5">
                    {data.hashtags.low_competition.slice(0, 6).map((tag, i) => (
                      <span key={i} className="text-xs text-gray-400 bg-yt-dark px-1.5 py-0.5 rounded">{tag}</span>
                    ))}
                  </div>
               </div>
            </div>
         </Card>
      </div>

    </div>
  );
};

export default ResultsGrid;