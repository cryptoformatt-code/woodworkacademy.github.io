
import { GoogleGenAI, Type } from "@google/genai";
import type { SkillContent, SkillBlueprint, Source, CategoryInsights } from '../types';

// FIX: Per coding guidelines, API key is taken directly from environment variables,
// and we assume it's properly configured. Removed unnecessary checks.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const schema = {
  type: Type.OBJECT,
  properties: {
    summary: {
      type: Type.STRING,
      description: "A brief, engaging summary of the woodworking skill, highlighting what a beginner can expect to learn.",
    },
    keyTopics: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "A list of 5-7 critical sub-skills or key topics a person would learn from watching tutorials on this subject. For example, for 'Wooden Chairs', topics might include 'Leg and Spindle Turning', 'Seat Contouring', 'Joinery Techniques (Mortise and Tenon)', etc.",
    },
    commentHighlights: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "A list of 3-4 common themes, tips, or pitfalls frequently mentioned in the comments of tutorials on this subject. Frame these as 'Community Wisdom' or 'Pro-Tips from the Comments'. For example, 'Choosing the right wood is crucial for durability', or 'Many beginners struggle with getting angles right, so measure twice!'.",
    },
  },
  required: ["summary", "keyTopics", "commentHighlights"],
};


export const generateSkillContent = async (skillName: string): Promise<SkillContent | null> => {
  try {
    // FIX: Refactored to use systemInstruction for better prompt structure and clarity, per Gemini API guidelines.
    const prompt = `For the woodworking skill "${skillName}", please generate a concise summary, key learning topics, and highlights from community comments.`;

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            systemInstruction: "You are a helpful AI assistant for a woodworking app.",
            responseMimeType: "application/json",
            responseSchema: schema,
        },
    });
    
    const jsonText = response.text.trim();
    // FIX: The response text is a JSON string which needs to be parsed. The previous comment was incorrect.
    return JSON.parse(jsonText) as SkillContent;
  } catch (error) {
    console.error("Error generating skill content:", error);
    return {
        summary: "Could not generate a summary. There might be an issue with the AI service. Please try again later.",
        keyTopics: ["Error fetching topics"],
        commentHighlights: ["Error fetching community insights"]
    };
  }
};

const blueprintSchema = {
  type: Type.OBJECT,
  properties: {
    toolsAndMaterials: {
      type: Type.ARRAY,
      description: "A list of essential tools and materials for this project. Each item should have a name and a brief description or tip.",
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          description: { type: Type.STRING }
        },
        required: ["name", "description"]
      }
    },
    stepByStepGuide: {
      type: Type.ARRAY,
      description: "A simplified, high-level, step-by-step guide for the project. Each step should have a name (e.g., 'Milling the Lumber') and a brief description of the process.",
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          description: { type: Type.STRING }
        },
        required: ["name", "description"]
      }
    },
    safetyPrecautions: {
      type: Type.ARRAY,
      description: "A list of 3-5 critical safety precautions specific to this woodworking skill.",
      items: { type: Type.STRING }
    },
  },
  required: ["toolsAndMaterials", "stepByStepGuide", "safetyPrecautions"],
};

export const generateSkillBlueprint = async (skillName: string): Promise<SkillBlueprint | null> => {
  try {
    const prompt = `Based on a simulated analysis of numerous online video tutorials for the woodworking skill "${skillName}", create a structured 'Skill Blueprint'. This blueprint should be tailored for a beginner and cover the essential tools and materials, a simplified step-by-step guide, and crucial safety precautions.`;
    
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            systemInstruction: "You are an expert woodworking instructor creating clear, concise learning materials.",
            responseMimeType: "application/json",
            responseSchema: blueprintSchema,
        },
    });

    const jsonText = response.text.trim();
    return JSON.parse(jsonText) as SkillBlueprint;
  } catch (error) {
    console.error("Error generating skill blueprint:", error);
    return {
      toolsAndMaterials: [{ name: "Error", description: "Could not fetch tools and materials." }],
      stepByStepGuide: [{ name: "Error", description: "Could not fetch step-by-step guide." }],
      safetyPrecautions: ["Could not fetch safety precautions."],
    };
  }
};

export const askYouTubeAgent = async (query: string): Promise<{ text: string; sources: Source[] }> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: query,
      config: {
        tools: [{googleSearch: {}}],
        systemInstruction: "You are a 'Woodworking AI Agent'. Your goal is to provide a helpful, concise answer to the user's woodworking question and find relevant, high-quality YouTube videos or articles to support it. First provide a direct answer, then list the sources you used.",
      },
    });

    const text = response.text;
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    
    const sources: Source[] = groundingChunks
      .map((chunk: any) => chunk.web)
      .filter(web => web?.uri && web.title)
      .reduce((acc: Source[], current: Source) => {
        if (!acc.some(item => item.uri === current.uri)) {
          acc.push(current);
        }
        return acc;
      }, []);

    return { text, sources };
  } catch (error) {
    console.error("Error asking YouTube agent:", error);
    return {
      text: "I'm sorry, I encountered an error while searching. Please try again later.",
      sources: [],
    };
  }
};

const categoryInsightsSchema = {
    type: Type.OBJECT,
    properties: {
        keyLearnings: {
            type: Type.STRING,
            description: "A concise paragraph summarizing the key skills and techniques a viewer can expect to learn from videos in this category. Synthesize the common themes from the provided video titles."
        },
        communitySentiment: {
            type: Type.STRING,
            description: "A brief analysis of the likely community sentiment based on these types of videos. Mention overall tone (e.g., positive, encouraging) and common areas where beginners might express challenges."
        },
        whatViewersLiked: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "A bulleted list of 3-4 specific aspects that viewers likely praise in the comments. Examples: 'Clear step-by-step instructions', 'Creative finishing ideas', 'Budget-friendly material choices'."
        },
    },
    required: ["keyLearnings", "communitySentiment", "whatViewersLiked"],
};

export const generateCategoryInsights = async (categoryName: string, videoTitles: string[]): Promise<CategoryInsights | null> => {
    try {
        const prompt = `As a YouTube woodworking analyst, provide insights for the category "${categoryName}". Based on the following video titles, what are the key learnings, the likely community sentiment, and specific things viewers would praise in comments?

Video Titles:
- ${videoTitles.join('\n- ')}`;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                systemInstruction: "You are an expert analyst summarizing content and community feedback for a woodworking tutorial platform.",
                responseMimeType: "application/json",
                responseSchema: categoryInsightsSchema,
            },
        });
        
        const jsonText = response.text.trim();
        return JSON.parse(jsonText) as CategoryInsights;

    } catch (error) {
        console.error("Error generating category insights:", error);
        return {
            keyLearnings: "Could not generate a summary of key learnings. The AI service may be temporarily unavailable.",
            communitySentiment: "Unable to analyze community sentiment at this time.",
            whatViewersLiked: ["Error fetching praised aspects."],
        };
    }
};
