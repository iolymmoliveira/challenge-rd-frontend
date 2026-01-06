// getRecommendations.js

const getRecommendations = (
  formData = { selectedPreferences: [], selectedFeatures: [], selectedRecommendationType: "SingleProduct" },
  products
) => {
  if (!products?.length) return [];

  const { selectedPreferences = [], selectedFeatures = [], selectedRecommendationType } = formData;

  const productsScore = products.map((product, index) => {
    let score = 0;

    // Score by Preferences
    if (product.preferences?.length) {
      const matchedPreferences = product.preferences.filter(preference =>
        selectedPreferences.includes(preference)
      );
      score += matchedPreferences.length;
    }

    // Score by Features
    if (product.features?.length) {
      const matchedFeatures = product.features.filter(feature =>
        selectedFeatures.includes(feature)
      );
      score += matchedFeatures.length;
    }

    return {
      ...product,
      score,
      index,
    };
  });

  const productsWithScore = productsScore.filter(product => product.score > 0);

  productsWithScore.sort((a, b) => {
    if (b.score !== a.score) {
      return b.score - a.score;
    }
    
    return b.index - a.index;
  });

  if (selectedRecommendationType === "SingleProduct") {
    return productsWithScore.length ? [productsWithScore[0]] : [];
  }

  return productsWithScore;
};

export default { getRecommendations };
