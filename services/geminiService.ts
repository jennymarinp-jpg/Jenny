
import { GoogleGenAI, Type } from '@google/genai';
import { ScenarioData, RiskType } from '../types';
import { SCENARIO_SCHEMA } from '../constants';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const generateScenario = async (riskType: RiskType): Promise<ScenarioData | null> => {
  try {
    const prompt = `Crea un escenario de juego de prevención de riesgos laborales sobre ${riskType.promptTopic}. El escenario debe contener exactamente 5 riesgos ocultos. Genera una respuesta JSON que se ajuste al esquema proporcionado. Todo el texto debe estar en español.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: SCENARIO_SCHEMA,
      },
    });
    
    const jsonText = response.text.trim();
    const parsedData = JSON.parse(jsonText);

    // Basic validation
    if (parsedData && parsedData.risks && Array.isArray(parsedData.risks)) {
      return parsedData as ScenarioData;
    } else {
      console.error("Generated data does not match expected structure:", parsedData);
      return null;
    }

  } catch (error) {
    console.error('Error generating scenario with Gemini:', error);
    // You could implement a fallback to static data here
    return null;
  }
};
