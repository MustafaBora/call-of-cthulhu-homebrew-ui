/**
 * Application configuration
 * Environment-based backend URL selection
 */

const API_BASE_URL = 
  process.env.NODE_ENV === 'development'
    ? 'http://localhost:100'
    : 'https://api.avilelle.com';

// Older offline entries stored the full production URL.
const queuedApiUrl = (url) => {
  const previous = 'https://d100-ew70.onrender.com/';
  return process.env.NODE_ENV === 'production' && url.startsWith(previous)
    ? API_BASE_URL + '/' + url.slice(previous.length)
    : url;
};

export { API_BASE_URL, queuedApiUrl };
