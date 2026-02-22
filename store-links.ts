// Store links are intentionally kept as project constants.
// Keep direct listing URLs in overrides; fallbacks ensure clickable badges if overrides are cleared.
const APP_STORE_URL_OVERRIDE = 'https://apps.apple.com/us/app/finn-social/id6757938889';
const PLAY_STORE_URL_OVERRIDE = 'https://play.google.com/store/apps/details?id=com.edufelip.finn';

const APP_STORE_FALLBACK_URL = 'https://apps.apple.com/us/search?term=finn%20social';
const PLAY_STORE_FALLBACK_URL = 'https://play.google.com/store/search?q=finn%20social&c=apps';

export const APP_STORE_URL = APP_STORE_URL_OVERRIDE || APP_STORE_FALLBACK_URL;
export const PLAY_STORE_URL = PLAY_STORE_URL_OVERRIDE || PLAY_STORE_FALLBACK_URL;
