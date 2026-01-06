// getRecommendations.js

/**
 * Calculates the score for a single product based on matched preferences and features.
 * Complexity: O(p + f) where p and f are the number of product preferences/features.
 */
const calculateProductScore = (product, selectedPreferencesSet, selectedFeaturesSet) => {
  let score = 0;

  if (product.preferences?.length) {
    score += product.preferences.filter(p => selectedPreferencesSet.has(p)).length;
  }

  if (product.features?.length) {
    score += product.features.filter(f => selectedFeaturesSet.has(f)).length;
  }

  return score;
};

/**
 * Service to recommend products based on user form data.
 */
const getRecommendations = (formData = {}, products = []) => {
  // Early return for safety and performance
  if (!products?.length) return [];

  const {
    selectedPreferences = [],
    selectedFeatures = [],
    selectedRecommendationType = "SingleProduct",
  } = formData;

  // Using Sets for O(1) lookup performance instead of Array.includes O(n)
  const preferencesSet = new Set(selectedPreferences);
  const featuresSet = new Set(selectedFeatures);

  const productsWithScore = products
    .map((product, index) => ({
      ...product,
      score: calculateProductScore(product, preferencesSet, featuresSet),
      index, // Storing original index for tie-breaking rule
    }))
    .filter(p => p.score > 0);

  // Sorting logic:
  // 1. Highest score first
  // 2. If tie, highest index first (last valid product as per requirements)
  productsWithScore.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return b.index - a.index;
  });

  return selectedRecommendationType === "SingleProduct"
    ? productsWithScore.slice(0, 1)
    : productsWithScore;
};

const recommendationService = {
  getRecommendations,
};

export default recommendationService;