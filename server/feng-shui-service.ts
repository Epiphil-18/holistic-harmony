import { invokeLLM } from "./_core/llm";
import { storagePut } from "./storage";

export interface FengShuiRecommendation {
  id: string;
  action: "move" | "remove" | "replace" | "include";
  title: string;
  description: string;
  why: string;
  element: string; // Five-element reference
  priority: "high" | "medium" | "low";
}

export interface FengShuiAnalysisResult {
  roomType: string;
  intention: string;
  chiScore: number;
  recommendations: FengShuiRecommendation[];
  summary: string;
}

/**
 * Analyze a room photo and generate personalized Feng Shui recommendations
 * @param imageUrl - S3 URL of the room photo
 * @param roomType - Type of room (living, bedroom, kitchen, office, other)
 * @param intention - User's intention for the space (calm, focus, abundance, connection)
 * @returns Feng Shui analysis with recommendations
 */
export async function analyzeFengShuiRoom(
  imageUrl: string,
  roomType: string,
  intention: string
): Promise<FengShuiAnalysisResult> {
  const systemPrompt = `You are a Feng Shui expert AI that analyzes room photos and provides personalized recommendations.
Your goal is to help users improve the energy flow (Chi) in their spaces.

When analyzing a room, consider:
1. The Five Elements (Wood, Fire, Earth, Metal, Water) and their balance
2. The flow of energy (Chi) through the space
3. The Bagua map zones and their alignment with the user's intention
4. Furniture placement, colors, lighting, and clutter
5. The specific intention the user wants to cultivate (calm, focus, abundance, connection)

Provide actionable, specific recommendations that are practical to implement.
Each recommendation should fall into one of these categories:
- "move": Reposition furniture or items
- "remove": Clear clutter or remove items blocking energy
- "include": Add new elements (plants, mirrors, lights, etc.)
- "replace": Swap items for better alternatives

Return your analysis as a JSON object with this exact structure:
{
  "chiScore": <number 0-100>,
  "summary": "<brief overview of the room's current energy>",
  "recommendations": [
    {
      "action": "<move|remove|replace|include>",
      "title": "<short action title>",
      "description": "<specific, actionable instruction>",
      "why": "<explanation of Feng Shui principle>",
      "element": "<Wood|Fire|Earth|Metal|Water>",
      "priority": "<high|medium|low>"
    }
  ]
}

Provide 5-7 recommendations, with at least 2 marked as "high" priority.`;

  const userPrompt = `Please analyze this ${roomType} room photo for Feng Shui optimization.
The user wants to cultivate a sense of ${intention} in this space.
Provide specific, actionable recommendations to improve the Chi flow and support their intention.`;

  try {
    const response = await invokeLLM({
      messages: [
        { role: "system", content: systemPrompt },
        {
          role: "user",
          content: [
            { type: "text" as const, text: userPrompt },
            {
              type: "image_url" as const,
              image_url: {
                url: imageUrl,
                detail: "high" as const,
              },
            },
          ] as any,
        },
      ],
      response_format: { type: "json_object" },
    });

    // Parse the LLM response
    const content = response.choices[0].message.content;
    const contentStr = typeof content === 'string' ? content : JSON.stringify(content);
    const parsed = JSON.parse(contentStr);

    // Validate and transform the response
    const recommendations: FengShuiRecommendation[] = (
      parsed.recommendations || []
    ).map((rec: any, index: number) => ({
      id: `rec-${Date.now()}-${index}`,
      action: rec.action || "include",
      title: rec.title || "Feng Shui adjustment",
      description: rec.description || "",
      why: rec.why || "",
      element: rec.element || "Earth",
      priority: rec.priority || "medium",
    }));

    return {
      roomType,
      intention,
      chiScore: Math.min(100, Math.max(0, parsed.chiScore || 50)),
      recommendations,
      summary: parsed.summary || "Room analysis complete",
    };
  } catch (error) {
    console.error("[Feng Shui Service] Analysis failed:", error);
    throw new Error("Failed to analyze room. Please try again.");
  }
}

/**
 * Upload a room photo to storage and return the URL
 * @param fileBuffer - Image file buffer
 * @param fileName - Original file name
 * @returns Storage URL
 */
export async function uploadRoomPhoto(
  fileBuffer: Buffer,
  fileName: string
): Promise<string> {
  try {
    const timestamp = Date.now();
    const storageKey = `feng-shui-rooms/${timestamp}-${fileName}`;

    const { url } = await storagePut(storageKey, fileBuffer, "image/jpeg");

    return url;
  } catch (error) {
    console.error("[Feng Shui Service] Upload failed:", error);
    throw new Error("Failed to upload photo. Please try again.");
  }
}
