import {scanFoodImage} from '../services/geminiService';
import {prepareImageForScan} from './imageUtils';

export const testGeminiWithImage = async (imagePath: string) => {
  try {
    console.log('Preparing image...');
    const base64 = await prepareImageForScan(imagePath);
    console.log('Scanning with Gemini...');
    const results = await scanFoodImage(base64);
    console.log('Gemini Result:', JSON.stringify(results, null, 2));
    return results;
  } catch (error) {
    console.error('Test failed:', error);
  }
};