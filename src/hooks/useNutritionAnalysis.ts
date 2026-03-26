import { useState } from 'react';
import { NutritionResponse } from '../types/nutrition';

const MOCK_RESPONSES: NutritionResponse[] = [
  {
    output: {
      status: 'success',
      food: [
        { name: 'Grilled Chicken Breast', quantity: '6 oz', calories: 280, protein: 35, carbs: 0, fat: 12 },
        { name: 'Brown Rice', quantity: '1 cup cooked', calories: 220, protein: 5, carbs: 45, fat: 2 },
        { name: 'Steamed Broccoli', quantity: '1 cup', calories: 55, protein: 4, carbs: 10, fat: 0.5 },
        { name: 'Olive Oil Drizzle', quantity: '1 tbsp', calories: 95, protein: 0, carbs: 0, fat: 10.5 },
      ],
      total: { calories: 650, protein: 44, carbs: 55, fat: 25 },
    },
  },
  {
    output: {
      status: 'success',
      food: [
        { name: 'Sesame Seed Bun', quantity: '1 bun', calories: 150, protein: 5, carbs: 28, fat: 2 },
        { name: 'Beef Patty', quantity: '2 patties (4 oz each)', calories: 500, protein: 44, carbs: 0, fat: 36 },
        { name: 'Lettuce & Tomato', quantity: '2 leaves, 2 slices', calories: 15, protein: 1, carbs: 3, fat: 0 },
        { name: 'Cheddar Cheese', quantity: '1 slice', calories: 113, protein: 7, carbs: 0, fat: 9 },
      ],
      total: { calories: 778, protein: 57, carbs: 31, fat: 47 },
    },
  },
  {
    output: {
      status: 'success',
      food: [
        { name: 'Caesar Salad Base', quantity: '2 cups romaine', calories: 20, protein: 2, carbs: 4, fat: 0 },
        { name: 'Caesar Dressing', quantity: '2 tbsp', calories: 160, protein: 1, carbs: 1, fat: 17 },
        { name: 'Parmesan Cheese', quantity: '1 oz', calories: 110, protein: 10, carbs: 1, fat: 7 },
        { name: 'Croutons', quantity: '1/2 cup', calories: 80, protein: 2, carbs: 15, fat: 2 },
        { name: 'Grilled Shrimp', quantity: '6 large', calories: 120, protein: 23, carbs: 1, fat: 2 },
      ],
      total: { calories: 490, protein: 38, carbs: 22, fat: 28 },
    },
  },
];

export function useNutritionAnalysis() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<NutritionResponse | null>(null);
  const [isMockData, setIsMockData] = useState(false);

  const analyzeImage = async (file: File) => {
    setIsLoading(true);
    setError(null);
    setResult(null);
    setIsMockData(false);

    const webhookUrl = import.meta.env.VITE_WEBHOOK_URL as string;

    const showMockWithError = (errMsg: string) => {
      const mock = MOCK_RESPONSES[Math.floor(Math.random() * MOCK_RESPONSES.length)];
      setResult(mock);
      setIsMockData(true);
      setError(`Webhook error: ${errMsg} - showing demo data`);
    };

    if (!webhookUrl || webhookUrl === 'YOUR_N8N_WEBHOOK_URL_HERE') {
      showMockWithError('No webhook URL configured');
      setIsLoading(false);
      return;
    }

    try {
      const formData = new FormData();
      formData.append('image', file, file.name);

      const response = await fetch(webhookUrl, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        showMockWithError(`HTTP ${response.status} ${response.statusText}`);
        return;
      }

      const text = await response.text();
      if (!text || text.trim() === '') {
        showMockWithError('Empty response from server');
        return;
      }

      let data: NutritionResponse;
      try {
        data = JSON.parse(text) as NutritionResponse;
      } catch {
        showMockWithError('Invalid JSON response');
        return;
      }

      if (!data.output || data.output.status !== 'success') {
        showMockWithError('Response status is not success');
        return;
      }

      if (typeof data.output.total?.calories !== 'number') {
        showMockWithError('Response missing required nutrition fields');
        return;
      }

      setResult(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Network error';
      showMockWithError(message);
    } finally {
      setIsLoading(false);
    }
  };

  const reset = () => {
    setResult(null);
    setError(null);
    setIsMockData(false);
    setIsLoading(false);
  };

  return { analyzeImage, isLoading, error, result, isMockData, reset };
}
