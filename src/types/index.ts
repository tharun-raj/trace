export interface DishResult {
  name: string;
  cuisine_type: 'indian' | 'western' | 'chinese' | 'other';
  estimated_grams: number;
  confidence: 'high' | 'medium' | 'low';
}

export interface GeminiResponse {
  dishes: DishResult[];
}

export interface NutritionData {
  name: string;
  calories_per_100g: number;
  protein_per_100g: number;
  carbs_per_100g: number;
  fat_per_100g: number;
  source: 'ifct' | 'usda' | 'ai_estimate';
}

export interface ScanResult {
  id: string;
  dish: DishResult;
  nutrition: NutritionData;
  estimated_grams: number;
  total_calories: number;
  total_protein: number;
  total_carbs: number;
  total_fat: number;
  scanned_at: string;
  meal_score: 'solid' | 'decent' | 'heavy' | 'carb_heavy' | 'unknown';
}

export interface DailySummary {
  date: string;
  total_calories: number;
  total_protein: number;
  total_carbs: number;
  total_fat: number;
  scan_count: number;
}