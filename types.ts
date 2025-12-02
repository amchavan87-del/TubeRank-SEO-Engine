export interface VideoStats {
  views: number;
  likes: number | null;
  comments: number | null;
}

export interface VideoMetadata {
  id: string;
  title: string;
  description: string;
  channel: string;
  published_at: string;
  stats: VideoStats;
  tags: string[];
  duration: string;
  thumbnail: string | null;
}

export interface NicheData {
  name: string;
  confidence: number;
}

export interface Competitor {
  title: string;
  url: string;
  channel: string;
  views: number;
  published_at: string;
  duration: string;
  tags: string[];
  description: string;
  engagement_rate: number | null;
  growth_rate: string;
  notes: string;
}

export interface CompetitorInsight {
  summary: string;
  view_velocity_comparison: string;
  missing_opportunities: string[];
}

export interface Keyword {
  text: string;
  type: 'short' | 'long';
  intent: 'informational' | 'transactional' | 'entertainment' | 'news' | 'educational';
  competition: 'low' | 'medium' | 'high';
}

export interface TrendingTopic {
  topic: string;
  why_trending: string;
  suggested_angle: string;
}

export interface TitleSuggestion {
  title: string;
  predicted_ctr_score: number;
  ctr_label: 'Low' | 'Medium' | 'High';
}

export interface TitlesData {
  suggestions: TitleSuggestion[];
  top_recommended: string[];
}

export interface DescriptionData {
  text: string;
  hashtags: string[];
}

export interface HashtagData {
  high_competition: string[];
  medium_competition: string[];
  low_competition: string[];
}

export interface ThumbnailAnalysis {
  analyzed: boolean;
  face_count: number | null;
  has_text: boolean | null;
  dominant_colors: string[];
  readability_score: number | null;
  suggestions: string[];
}

export interface CtrItem {
  title: string;
  predicted_ctr_score: number;
  label: 'Low' | 'Medium' | 'High';
  ctr_explanation: string[];
}

export interface CtrAnalysis {
  current: CtrItem;
  by_title_suggestion: CtrItem[];
}

export interface ABTest {
  title_a: string;
  title_b: string;
  predicted_winner: 'A' | 'B' | 'Tie';
  confidence_percent: number;
  reason: string;
}

export interface SeoScoreBreakdown {
  keywords: number;
  titles: number;
  description: number;
  tags: number;
  thumbnail: number;
}

export interface SeoScore {
  score: number;
  breakdown: SeoScoreBreakdown;
  top_actions: string[];
}

export interface SEOResult {
  video: VideoMetadata;
  niche: NicheData;
  competitors: Competitor[];
  competitor_insight: CompetitorInsight;
  keywords: Keyword[];
  trending_topics: TrendingTopic[];
  titles: TitlesData;
  descriptions: DescriptionData[];
  hashtags: HashtagData;
  thumbnail_analysis: ThumbnailAnalysis;
  ctr_analysis: CtrAnalysis;
  ab_test: ABTest;
  seo_score: SeoScore;
  generated_at: string;
}