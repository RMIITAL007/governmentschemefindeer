const calculateMatchPercentage = (userProfile, schemeEligibility) => {
  let matchPoints = 0;
  let totalPoints = 0;

  totalPoints += 25;
  if (schemeEligibility.minAge && schemeEligibility.maxAge) {
    if (userProfile.age >= schemeEligibility.minAge && userProfile.age <= schemeEligibility.maxAge) {
      matchPoints += 25;
    }
  } else if (schemeEligibility.minAge) {
    if (userProfile.age >= schemeEligibility.minAge) {
      matchPoints += 25;
    }
  } else if (schemeEligibility.maxAge) {
    if (userProfile.age <= schemeEligibility.maxAge) {
      matchPoints += 25;
    }
  } else {
    matchPoints += 25;
  }

  totalPoints += 25;
  if (schemeEligibility.income) {
    const { min, max } = schemeEligibility.income;
    if (min && max) {
      if (userProfile.income >= min && userProfile.income <= max) {
        matchPoints += 25;
      }
    } else if (min) {
      if (userProfile.income >= min) {
        matchPoints += 25;
      }
    } else if (max) {
      if (userProfile.income <= max) {
        matchPoints += 25;
      }
    }
  } else {
    matchPoints += 25; 
  }

  totalPoints += 20;
  if (schemeEligibility.categories && schemeEligibility.categories.length > 0) {
    if (schemeEligibility.categories.includes(userProfile.category)) {
      matchPoints += 20;
    }
  } else {
    matchPoints += 20;
  }

  totalPoints += 15;
  if (schemeEligibility.states && schemeEligibility.states.length > 0) {
    if (schemeEligibility.states.includes(userProfile.state) || schemeEligibility.states.includes('All')) {
      matchPoints += 15;
    }
  } else {
    matchPoints += 15;
  }

  totalPoints += 10;
  if (schemeEligibility.professions && schemeEligibility.professions.length > 0) {
    if (schemeEligibility.professions.includes(userProfile.profession)) {
      matchPoints += 10;
    }
  } else {
    matchPoints += 10;
  }

  totalPoints += 5;
  if (schemeEligibility.educationLevels && schemeEligibility.educationLevels.length > 0) {
    if (schemeEligibility.educationLevels.includes(userProfile.educationLevel)) {
      matchPoints += 5;
    }
  } else {
    matchPoints += 5;
  }

  const percentage = (matchPoints / totalPoints) * 100;
  const isEligible = percentage >= 75;

  return {
    percentage: Math.round(percentage),
    isEligible,
    matchPoints,
    totalPoints
  };
};

const matchUserWithSchemes = (userProfile, schemes) => {
  return schemes
    .map(scheme => {
      const matchData = calculateMatchPercentage(userProfile, scheme.eligibility);
      return {
        ...scheme.toObject?.() || scheme,
        matchPercentage: matchData.percentage,
        isEligible: matchData.isEligible
      };
    })
    .filter(scheme => scheme.isEligible)
    .sort((a, b) => b.matchPercentage - a.matchPercentage);
};

module.exports = {
  calculateMatchPercentage,
  matchUserWithSchemes
};
