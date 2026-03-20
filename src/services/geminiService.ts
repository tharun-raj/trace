import axios from 'axios';
import {GEMINI_API_KEY} from '@env';
import {GeminiResponse, DishResult} from '../types';

const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`;

const INDIAN_PORTIONS = `
- 1 medium roti / chapati = 30-35g
- 1 large roti / paratha = 60-80g
- 1 katori (small bowl) dal/curry = 150ml = ~160g
- 1 cup cooked white rice = 150g
- 1 medium dry sabzi serving = 100g
- 1 piece chicken curry bone-in = 120-150g
- 1 piece chicken curry boneless = 80-100g
- 1 medium dosa = 80g
- 2 idlis = 100g
- 1 serving poha / upma = 150g
- 1 standard thali = identify each component separately
`;

const WESTERN_PORTIONS = `
- 1 burger patty = 100-120g
- 1 slice pizza = 100-120g
- 1 cup pasta cooked = 180g
- 1 medium sandwich = 150-180g
- 1 medium bowl salad = 150g
`;

const PROMPT = `
You are a nutrition assistant specialising in Indian and continental cuisine.

Analyse the food in this image. For each dish visible:
1. Identify the dish name as specifically as possible
2. Identify the cuisine type: indian, western, chinese, or other
3. Estimate the portion weight in grams

Use these Indian reference sizes:
${INDIAN_PORTIONS}

Use these Western reference sizes:
${WESTERN_PORTIONS}

Rules:
- List each dish component separately
- If confidence is low, set confidence to low
- Do NOT estimate calories — only dish name, cuisine, and grams
- Return ONLY valid JSON, no explanation, no markdown

{
  "dishes": [
    {
      "name": "dal tadka",
      "cuisine_type": "indian",
      "estimated_grams": 160,
      "confidence": "high"
    }
  ]
}
`;

export const scanFoodImage = async (
  base64Image: string,
): Promise<DishResult[]> => {
  try {
    const response = await axios.post(GEMINI_URL, {
      contents: [
        {
          parts: [
            {
              inline_data: {
                mime_type: 'image/jpeg',
                data: base64Image,
              },
            },
            {
              text: PROMPT,
            },
          ],
        },
      ],
      generationConfig: {
        temperature: 0.1,
        maxOutputTokens: 1024,
      },
    });

    const rawText =
      response.data.candidates[0].content.parts[0].text;

    // Strip markdown if Gemini adds it anyway
    const cleaned = rawText
      .replace(/```json/g, '')
      .replace(/```/g, '')
      .trim();

    const parsed: GeminiResponse = JSON.parse(cleaned);
    return parsed.dishes;
  } catch (error) {
    console.error('Gemini scan error:', error);
    throw new Error('Failed to scan food image');
  }
};