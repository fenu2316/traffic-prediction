import { GoogleGenAI } from "@google/genai";
import { TrafficApiResponse, CongestionLabel } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export async function explainTraffic(data: TrafficApiResponse): Promise<string> {
  if (!process.env.GEMINI_API_KEY) return "AI reasoning unavailable without API key.";

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are an expert AI traffic prediction system. Given the following traffic data, explain the situation and recommend actions to the user in 2-3 concise sentences.
      
      Location: ${data.location.segment_id}
      Congestion: ${data.prediction.congestion_label} (${data.prediction.congestion_score}/100)
      Speed: ${data.prediction.predicted_speed_kmh} km/h
      Incidents: ${data.incidents.map(i => `${i.type} (Severity ${i.severity})`).join(", ") || "None"}
      Recommendation: ${data.recommended_route.reason}
      `,
      config: {
        systemInstruction: "Respond conversationally and professionally as a SaaS traffic assistant. Be precise but helpful.",
      },
    });

    return response.text || "No explanation provided.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error generating AI explanation.";
  }
}

export async function getConversationalTraffic(query: string): Promise<string> {
   if (!process.env.GEMINI_API_KEY) return "Traffic bot offline.";

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: query,
      config: {
        systemInstruction: "You are the OptiTraff conversational interface. Users ask you about traffic on specific roads. Respond with a key metric (congestion label + ETA) and a brief cause or alternative suggestions based on your simulation capability.",
      },
    });

    return response.text || "I'm not sure about that segment right now.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I am having trouble accessing live traffic data right now.";
  }
}
