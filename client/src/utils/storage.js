export const LAST_PROFILE_STORAGE_KEY = 'gov-scheme-finder:last-profile';
export const DOCUMENT_VAULT_STORAGE_KEY = 'gov-scheme-finder:document-vault';
export const DEADLINE_TRACKER_STORAGE_KEY = 'gov-scheme-finder:deadline-tracker';

export const readJsonStorage = (key, fallback) => {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    console.error(`Error reading storage key ${key}:`, error);
    return fallback;
  }
};

export const writeJsonStorage = (key, value) => {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error writing storage key ${key}:`, error);
  }
};
