const DIRECT_APPLY_HINTS = [
  'apply on',
  'register on',
  'apply through',
  'portal',
  'website',
  'platform'
];

const NON_DIRECT_HINTS = [
  'nearest bank',
  'post office',
  'government office',
  'district office',
  'health center',
  'anganwadi',
  'lpg distributor',
  'training center',
  'school',
  'college',
  'institution',
  'gram panchayat',
  'municipal office',
  'automatic enrollment',
  'varies by state',
  'office',
  'center'
];

export const getDirectApplyLink = (scheme) => {
  if (!scheme?.officialLink || !scheme?.applicationProcess) {
    return null;
  }

  const officialLink = scheme.officialLink.trim();
  const processText = scheme.applicationProcess.toLowerCase();

  if (!officialLink.startsWith('http')) {
    return null;
  }

  if (NON_DIRECT_HINTS.some((hint) => processText.includes(hint))) {
    return null;
  }

  if (DIRECT_APPLY_HINTS.some((hint) => processText.includes(hint))) {
    return officialLink;
  }

  return null;
};
