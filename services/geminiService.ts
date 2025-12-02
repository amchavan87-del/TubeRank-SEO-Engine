import { GoogleGenAI, Type, Schema } from "@google/genai";
import { SEOResult } from "../types";

export const analyzeSEO = async (query: string): Promise<SEOResult> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing. Please set the API_KEY environment variable.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  // Define strict schema based on user requirements
  const schema: Schema = {
    type: Type.OBJECT,
    properties: {
      video: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          title: { type: Type.STRING },
          description: { type: Type.STRING },
          channel: { type: Type.STRING },
          published_at: { type: Type.STRING },
          stats: {
            type: Type.OBJECT,
            properties: {
              views: { type: Type.NUMBER },
              likes: { type: Type.NUMBER, nullable: true },
              comments: { type: Type.NUMBER, nullable: true }
            },
            required: ["views"]
          },
          tags: { type: Type.ARRAY, items: { type: Type.STRING } },
          duration: { type: Type.STRING },
          thumbnail: { type: Type.STRING, nullable: true }
        },
        required: ["id", "title", "description", "channel", "published_at", "stats", "tags", "duration"]
      },
      niche: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          confidence: { type: Type.NUMBER }
        },
        required: ["name", "confidence"]
      },
      competitors: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            url: { type: Type.STRING },
            channel: { type: Type.STRING },
            views: { type: Type.NUMBER },
            published_at: { type: Type.STRING },
            duration: { type: Type.STRING },
            tags: { type: Type.ARRAY, items: { type: Type.STRING } },
            description: { type: Type.STRING, description: "First 200 characters of the competitor description" },
            engagement_rate: { type: Type.NUMBER, nullable: true, description: "Percentage of viewers who liked/commented (e.g. 5.5)" },
            growth_rate: { type: Type.STRING, description: "Estimated views per day/hour text (e.g. '1.2k views/day')" },
            notes: { type: Type.STRING }
          },
          required: ["title", "url", "channel", "views", "published_at", "duration", "tags", "description", "growth_rate", "notes"]
        }
      },
      competitor_insight: {
        type: Type.OBJECT,
        properties: {
          summary: { type: Type.STRING, description: "Overall text comparison between user video and competitors" },
          view_velocity_comparison: { type: Type.STRING, description: "Comparison of growth rates" },
          missing_opportunities: { type: Type.ARRAY, items: { type: Type.STRING }, description: "What competitors are doing that the user is not" }
        },
        required: ["summary", "view_velocity_comparison", "missing_opportunities"]
      },
      keywords: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            text: { type: Type.STRING },
            type: { type: Type.STRING, enum: ["short", "long"] },
            intent: { type: Type.STRING, enum: ["informational", "transactional", "entertainment", "news", "educational"] },
            competition: { type: Type.STRING, enum: ["low", "medium", "high"] }
          },
          required: ["text", "type", "intent", "competition"]
        }
      },
      trending_topics: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            topic: { type: Type.STRING },
            why_trending: { type: Type.STRING },
            suggested_angle: { type: Type.STRING }
          },
          required: ["topic", "why_trending", "suggested_angle"]
        }
      },
      titles: {
        type: Type.OBJECT,
        properties: {
          suggestions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                predicted_ctr_score: { type: Type.NUMBER },
                ctr_label: { type: Type.STRING, enum: ["Low", "Medium", "High"] }
              },
              required: ["title", "predicted_ctr_score", "ctr_label"]
            }
          },
          top_recommended: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["suggestions", "top_recommended"]
      },
      descriptions: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            text: { type: Type.STRING },
            hashtags: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["text", "hashtags"]
        }
      },
      hashtags: {
        type: Type.OBJECT,
        properties: {
          high_competition: { type: Type.ARRAY, items: { type: Type.STRING } },
          medium_competition: { type: Type.ARRAY, items: { type: Type.STRING } },
          low_competition: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["high_competition", "medium_competition", "low_competition"]
      },
      thumbnail_analysis: {
        type: Type.OBJECT,
        properties: {
          analyzed: { type: Type.BOOLEAN },
          face_count: { type: Type.NUMBER, nullable: true },
          has_text: { type: Type.BOOLEAN, nullable: true },
          dominant_colors: { type: Type.ARRAY, items: { type: Type.STRING } },
          readability_score: { type: Type.NUMBER, nullable: true },
          suggestions: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["analyzed", "dominant_colors", "suggestions"]
      },
      ctr_analysis: {
        type: Type.OBJECT,
        properties: {
          current: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              predicted_ctr_score: { type: Type.NUMBER },
              label: { type: Type.STRING, enum: ["Low", "Medium", "High"] },
              ctr_explanation: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ["title", "predicted_ctr_score", "label", "ctr_explanation"]
          },
          by_title_suggestion: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                predicted_ctr_score: { type: Type.NUMBER },
                label: { type: Type.STRING, enum: ["Low", "Medium", "High"] },
                ctr_explanation: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["title", "predicted_ctr_score", "label", "ctr_explanation"]
            }
          }
        },
        required: ["current", "by_title_suggestion"]
      },
      ab_test: {
        type: Type.OBJECT,
        properties: {
          title_a: { type: Type.STRING },
          title_b: { type: Type.STRING },
          predicted_winner: { type: Type.STRING, enum: ["A", "B", "Tie"] },
          confidence_percent: { type: Type.NUMBER },
          reason: { type: Type.STRING }
        },
        required: ["title_a", "title_b", "predicted_winner", "confidence_percent", "reason"]
      },
      seo_score: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.NUMBER },
          breakdown: {
            type: Type.OBJECT,
            properties: {
              keywords: { type: Type.NUMBER },
              titles: { type: Type.NUMBER },
              description: { type: Type.NUMBER },
              tags: { type: Type.NUMBER },
              thumbnail: { type: Type.NUMBER }
            },
            required: ["keywords", "titles", "description", "tags", "thumbnail"]
          },
          top_actions: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["score", "breakdown", "top_actions"]
      },
      generated_at: { type: Type.STRING }
    },
    required: ["video", "niche", "competitors", "competitor_insight", "keywords", "trending_topics", "titles", "descriptions", "hashtags", "thumbnail_analysis", "ctr_analysis", "ab_test", "seo_score", "generated_at"]
  };

  const isUrl = query.toLowerCase().includes('youtube.com/') || query.toLowerCase().includes('youtu.be/');
  const inputJSON = JSON.stringify({
    video_url: isUrl ? query : "",
    topic_or_keyword: isUrl ? "" : query,
    thumbnail_base64: "", // No image upload in this version
    preferred_language: "en"
  });

  const prompt = `
    Input:
    ${inputJSON}

    Task:
    Analyze the given YouTube video URL (or Keyword Topic).
    If a URL is provided, simulate fetching official metadata using YouTube Data API v3 logic.
    
    CRITICAL INSTRUCTION FOR EXTRACTION & COMPETITOR ANALYSIS:
    1. EXTRACT DATA: For the input video (if URL), extract Title, full Description, and all Tags.
    2. COMPETITOR SCAN: Identify 5-8 top competitors in the niche.
    3. COMPETITOR EXTRACTION: For each competitor, extract:
       - Title, Channel, Duration
       - Views, Engagement Rate, Growth Rate (views/time)
       - **Tags** (List the top 5-10 tags used)
       - **Description** (Extract the first 2-3 sentences or key summary)
    4. COMPARE: Compare these stats with the input video to generate insights.

    Perform the following analyses:
    1. Video metadata summary (Title, Description, Tags, Stats).
    2. Competitor analysis (With detailed extracted tags and descriptions).
    3. Niche detection and 20-40 niche-focused keyword suggestions.
    4. Trending topic suggestions: 6-10 topic ideas with reason.
    5. Title suggestions: 10 optimized titles (include emotional/viral ones).
    6. Description suggestions: 3 SEO-ready descriptions.
    7. Hashtags/tags list: 30 hashtags categorized by competition.
    8. Thumbnail analysis strategy: Suggest colors and text.
    9. AI-based CTR prediction: Give a CTR score (0-100) for the video's current Title and suggestions.
    10. A/B Title Testing: Evaluate two strong title options and predict winner.
    11. SEO score (0-100) and prioritized action list.

    Output requirements:
    - MUST return strictly valid JSON matching the schema provided.
    - No markdown, no commentary.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
        temperature: 0.7, 
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as SEOResult;
    }
    throw new Error("Empty response from AI");
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};