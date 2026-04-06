const scoreEligibility = (profile, scheme) => {
  const eligibility = scheme.eligibility || {};
  let points = 0;
  let total = 0;
  const missingReasons = [];

  total += 25;
  if (profile.age >= (eligibility.minAge ?? 0) && profile.age <= (eligibility.maxAge ?? 100)) {
    points += 25;
  } else {
    missingReasons.push(`Age should be between ${eligibility.minAge ?? 0} and ${eligibility.maxAge ?? 100}`);
  }

  total += 25;
  const incomeMax = eligibility.income?.max;
  const incomeMin = eligibility.income?.min ?? 0;
  if ((incomeMax === undefined || profile.income <= incomeMax) && profile.income >= incomeMin) {
    points += 25;
  } else {
    missingReasons.push(`Income should be between ₹${incomeMin.toLocaleString()} and ₹${(incomeMax ?? profile.income).toLocaleString()}`);
  }

  total += 20;
  if (!eligibility.categories?.length || eligibility.categories.includes(profile.category)) {
    points += 20;
  } else {
    missingReasons.push(`Category needed: ${eligibility.categories.join(', ')}`);
  }

  total += 15;
  if (!eligibility.states?.length || eligibility.states.includes('All') || eligibility.states.includes(profile.state)) {
    points += 15;
  } else {
    missingReasons.push(`Available in: ${eligibility.states.join(', ')}`);
  }

  total += 10;
  if (!eligibility.professions?.length || eligibility.professions.includes(profile.profession)) {
    points += 10;
  } else {
    missingReasons.push(`Profession needed: ${eligibility.professions.join(', ')}`);
  }

  total += 5;
  if (!eligibility.educationLevels?.length || eligibility.educationLevels.includes(profile.educationLevel)) {
    points += 5;
  } else {
    missingReasons.push(`Education needed: ${eligibility.educationLevels.join(', ')}`);
  }

  return {
    matchPercentage: Math.round((points / total) * 100),
    missingReasons
  };
};

const inferTheme = (scheme) => {
  const text = `${scheme.name} ${scheme.description} ${scheme.overview || ''}`.toLowerCase();

  if (/(scholarship|education|student|doctoral)/.test(text)) return 'Education';
  if (/(health|insurance|medical|hospital)/.test(text)) return 'Health';
  if (/(loan|startup|employment|business|entrepreneur|skill)/.test(text)) return 'Livelihood';
  if (/(housing|awas|home)/.test(text)) return 'Housing';
  if (/(pension|senior|retirement)/.test(text)) return 'Security';
  if (/(digital|internet|technology)/.test(text)) return 'Digital Access';
  return 'Support';
};

const parseAmount = (benefitText) => {
  const lakhMatch = benefitText.match(/₹?\s?(\d+(?:\.\d+)?)\s*lakh/i);
  if (lakhMatch) {
    return Number(lakhMatch[1]) * 100000;
  }

  const plainAmountMatch = benefitText.match(/₹\s?([\d,]+)/);
  if (plainAmountMatch) {
    return Number(plainAmountMatch[1].replaceAll(',', ''));
  }

  return 0;
};

export const estimateSchemeValue = (scheme) => {
  const amounts = (scheme.benefits || []).map(parseAmount).filter((amount) => amount > 0);
  if (amounts.length === 0) {
    return 0;
  }
  return Math.max(...amounts);
};

export const buildStackOptimizer = (eligibleSchemes) => {
  const grouped = eligibleSchemes.reduce((acc, scheme) => {
    const theme = inferTheme(scheme);
    acc[theme] = acc[theme] || [];
    acc[theme].push(scheme);
    return acc;
  }, {});

  return Object.entries(grouped)
    .map(([theme, schemes]) => {
      const ranked = [...schemes].sort((a, b) => (b.matchPercentage || 0) - (a.matchPercentage || 0));
      const selected = ranked.slice(0, 2);
      return {
        theme,
        schemes: selected,
        explanation: `Start with ${selected.map((scheme) => scheme.name).join(' and ')} to cover your ${theme.toLowerCase()} needs without applying blindly.`
      };
    })
    .sort((a, b) => (b.schemes[0]?.matchPercentage || 0) - (a.schemes[0]?.matchPercentage || 0));
};

export const analyzeSchemeForProfile = (profile, scheme) => {
  if (!profile || !scheme) {
    return null;
  }

  const normalizedProfile = {
    ...profile,
    age: Number(profile.age),
    income: Number(profile.income)
  };
  const analysis = scoreEligibility(normalizedProfile, scheme);
  const reasons = analysis.missingReasons.slice(0, 3);
  const personalAdvice = reasons.length === 0
    ? `This scheme already fits your profile strongly. You can focus on documents and application readiness.`
    : `For your profile, ${scheme.name} is blocked mainly because ${reasons.join(', ').toLowerCase()}.`;
  const nextStep = reasons.some((reason) => reason.startsWith('Age should'))
    ? 'This one may become available later as your age changes.'
    : reasons.some((reason) => reason.startsWith('Income should'))
      ? 'Check whether updated income proof or family-income criteria can improve this match.'
      : reasons.some((reason) => reason.startsWith('Profession needed'))
        ? 'This scheme depends on a specific profession group, so it may not be the best immediate target.'
        : reasons.some((reason) => reason.startsWith('Education needed'))
          ? 'Education level is the main gap here, so keep this scheme as a future opportunity.'
          : reasons.length === 0
            ? 'You are already eligible, so the next step is to prepare documents and apply.'
            : 'Keep this scheme on your watchlist and recheck after profile or document updates.';

  return {
    matchPercentage: analysis.matchPercentage,
    missingReasons: reasons,
    personalAdvice,
    nextStep,
    isStrongFit: analysis.matchPercentage >= 75
  };
};

export const buildHouseholdRecommendations = (members, allSchemes) => {
  const perMember = members.map((member) => {
    const eligibleSchemes = (allSchemes || [])
      .map((scheme) => {
        const analysis = scoreEligibility(member, scheme);
        return {
          ...scheme,
          matchPercentage: analysis.matchPercentage
        };
      })
      .filter((scheme) => scheme.matchPercentage >= 75)
      .sort((a, b) => b.matchPercentage - a.matchPercentage);

    return {
      member,
      eligibleSchemes
    };
  });

  const uniqueSchemeCount = new Set(
    perMember.flatMap((entry) => entry.eligibleSchemes.map((scheme) => scheme._id))
  ).size;

  return {
    perMember,
    uniqueSchemeCount
  };
};

export const buildRoadmapEngine = (eligibleSchemes, vaultItems = []) => {
  const normalizedVault = vaultItems.map((item) => item.name.toLowerCase());

  const enrichedSchemes = (eligibleSchemes || []).map((scheme) => {
    const estimatedValue = estimateSchemeValue(scheme);
    const missingDocuments = (scheme.documents || []).filter(
      (documentName) => !normalizedVault.some((savedName) => savedName.includes(documentName.toLowerCase()) || documentName.toLowerCase().includes(savedName))
    );

    let lane = 'Explore Later';
    if ((scheme.matchPercentage || 0) >= 95 && missingDocuments.length <= 1) {
      lane = 'Apply First';
    } else if ((scheme.matchPercentage || 0) >= 85) {
      lane = 'Prepare Next';
    }

    return {
      ...scheme,
      estimatedValue,
      missingDocuments,
      lane
    };
  });

  const grouped = ['Apply First', 'Prepare Next', 'Explore Later'].map((lane) => ({
    lane,
    schemes: enrichedSchemes
      .filter((scheme) => scheme.lane === lane)
      .sort((a, b) => (b.estimatedValue || 0) - (a.estimatedValue || 0) || (b.matchPercentage || 0) - (a.matchPercentage || 0))
      .slice(0, 4)
  }));

  const totalEstimatedValue = enrichedSchemes.reduce((sum, scheme) => sum + (scheme.estimatedValue || 0), 0);

  return {
    grouped,
    totalEstimatedValue
  };
};

export const buildMissedBenefitsDetector = (eligibleSchemes) => {
  const totalEstimatedValue = (eligibleSchemes || []).reduce(
    (sum, scheme) => sum + estimateSchemeValue(scheme),
    0
  );

  const highValueSchemes = [...(eligibleSchemes || [])]
    .sort((a, b) => estimateSchemeValue(b) - estimateSchemeValue(a))
    .slice(0, 3)
    .map((scheme) => ({
      ...scheme,
      estimatedValue: estimateSchemeValue(scheme)
    }));

  return {
    totalEstimatedValue,
    highValueSchemes,
    message:
      totalEstimatedValue > 0
        ? `You may be missing benefits worth roughly ₹${totalEstimatedValue.toLocaleString()} if you do not act on these eligible schemes.`
        : 'Several eligible schemes are available, even where the exact value is not publicly stated.'
  };
};

export const buildLifeEventJourneys = (allSchemes = []) => {
  const events = [
    {
      id: 'student-launch',
      title: 'Student to Career Launch',
      profile: 'Scholarships, skill-building, startup support, and first-job readiness',
      filter: (scheme) => /student|scholarship|education|skill|startup|innovation/i.test(`${scheme.name} ${scheme.description} ${scheme.overview || ''}`)
    },
    {
      id: 'farmer-security',
      title: 'Farmer Security Path',
      profile: 'Income support, housing, health cover, and pension stacking for rural households',
      filter: (scheme) => /farmer|kisan|agri|awas|health|pension/i.test(`${scheme.name} ${scheme.description} ${scheme.overview || ''}`)
    },
    {
      id: 'women-progress',
      title: 'Women Progress Journey',
      profile: 'Savings, entrepreneurship, welfare, and skill-linked support for women',
      filter: (scheme) => /female|women|mahila|sukanya|entrepreneur|skill/i.test(`${scheme.name} ${scheme.description} ${scheme.overview || ''}`)
    },
    {
      id: 'business-growth',
      title: 'Small Business Growth',
      profile: 'Credit, seed funding, digital access, and employment support in one track',
      filter: (scheme) => /loan|mudra|startup|business|employment|digital/i.test(`${scheme.name} ${scheme.description} ${scheme.overview || ''}`)
    }
  ];

  return events.map((event) => {
    const schemes = allSchemes
      .filter(event.filter)
      .sort((a, b) => estimateSchemeValue(b) - estimateSchemeValue(a))
      .slice(0, 4);

    return {
      ...event,
      schemes
    };
  });
};

export const buildConflictDetector = (eligibleSchemes = []) => {
  const conflicts = [];

  for (let index = 0; index < eligibleSchemes.length; index += 1) {
    for (let compareIndex = index + 1; compareIndex < eligibleSchemes.length; compareIndex += 1) {
      const first = eligibleSchemes[index];
      const second = eligibleSchemes[compareIndex];
      const firstTheme = inferTheme(first);
      const secondTheme = inferTheme(second);
      const firstValue = estimateSchemeValue(first);
      const secondValue = estimateSchemeValue(second);

      if (firstTheme === secondTheme && firstTheme !== 'Support') {
        conflicts.push({
          first,
          second,
          reason: `Both schemes sit in the ${firstTheme.toLowerCase()} lane, so you should verify that benefits are stackable before applying for both.`,
          severity: firstValue > 0 && secondValue > 0 ? 'High overlap' : 'Possible overlap'
        });
      }
    }
  }

  return conflicts.slice(0, 4);
};

export const buildSchemeConflictDetails = (scheme, eligibleSchemes = []) => {
  if (!scheme) {
    return [];
  }

  const currentTheme = inferTheme(scheme);
  const currentValue = estimateSchemeValue(scheme);

  return eligibleSchemes
    .filter((candidate) => candidate._id !== scheme._id)
    .map((candidate) => {
      const candidateTheme = inferTheme(candidate);
      const candidateValue = estimateSchemeValue(candidate);

      if (candidateTheme !== currentTheme || currentTheme === 'Support') {
        return null;
      }

      return {
        scheme: candidate,
        severity: currentValue > 0 && candidateValue > 0 ? 'High overlap' : 'Possible overlap',
        reason: `${scheme.name} and ${candidate.name} both look like ${currentTheme.toLowerCase()}-focused schemes, so verify on the official portal whether both can be claimed together.`
      };
    })
    .filter(Boolean)
    .slice(0, 3);
};

export const buildThirtyDayPlanner = (eligibleSchemes = [], vaultItems = []) => {
  const vaultNames = vaultItems.map((item) => item.name.toLowerCase());
  const ranked = [...eligibleSchemes]
    .sort((a, b) => estimateSchemeValue(b) - estimateSchemeValue(a) || (b.matchPercentage || 0) - (a.matchPercentage || 0))
    .slice(0, 6);

  const weekBuckets = [
    { week: 'Week 1', focus: 'Shortlist and validate', tasks: [] },
    { week: 'Week 2', focus: 'Prepare documents', tasks: [] },
    { week: 'Week 3', focus: 'Fill applications', tasks: [] },
    { week: 'Week 4', focus: 'Track and follow up', tasks: [] }
  ];

  ranked.forEach((scheme, index) => {
    const missingDocuments = (scheme.documents || []).filter(
      (documentName) => !vaultNames.some((savedName) => savedName.includes(documentName.toLowerCase()) || documentName.toLowerCase().includes(savedName))
    );

    weekBuckets[0].tasks.push(`Review ${scheme.name} eligibility and confirm official portal details.`);

    if (missingDocuments.length > 0) {
      weekBuckets[1].tasks.push(`Collect ${missingDocuments.slice(0, 2).join(' and ')} for ${scheme.name}.`);
    }

    if (index < 3) {
      weekBuckets[2].tasks.push(`Submit or prepare the ${scheme.name} application as a priority case.`);
    } else {
      weekBuckets[3].tasks.push(`Keep ${scheme.name} ready as a backup or next-wave application.`);
    }
  });

  return weekBuckets.map((bucket) => ({
    ...bucket,
    tasks: bucket.tasks.slice(0, 4)
  }));
};
