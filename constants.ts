// Static constants
// News data is now fetched dynamically from the API

export const CURRENT_DATE = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
});