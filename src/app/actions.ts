'use server';

import { personalizedProductRecommendations } from '@/ai/flows/personalized-product-recommendations';

export async function getRecommendations(
  browsingHistory: string,
  currentProduct?: string
) {
  try {
    const result = await personalizedProductRecommendations({
      browsingHistory,
      currentProduct,
    });
    return result.recommendations.split(',').map((r) => r.trim());
  } catch (error) {
    console.error('Error getting recommendations:', error);
    return [];
  }
}
