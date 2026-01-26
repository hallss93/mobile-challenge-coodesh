require('dotenv/config');

const appJson = require('./app.json');

const envEntries = {
  DICTIONARY_BASE_URL: process.env.DICTIONARY_BASE_URL,
  SUPABASE_URL: process.env.SUPABASE_URL,
  SUPABASE_ANON_KEY: process.env.SUPABASE_ANON_KEY,
  FIREBASE_DAILY_WRITE_LIMIT: process.env.FIREBASE_DAILY_WRITE_LIMIT,
  FIREBASE_API_KEY: process.env.FIREBASE_API_KEY,
  FIREBASE_AUTH_DOMAIN: process.env.FIREBASE_AUTH_DOMAIN,
  FIREBASE_PROJECT_ID: process.env.FIREBASE_PROJECT_ID,
  FIREBASE_STORAGE_BUCKET: process.env.FIREBASE_STORAGE_BUCKET,
  FIREBASE_MESSAGING_SENDER_ID: process.env.FIREBASE_MESSAGING_SENDER_ID,
  FIREBASE_APP_ID: process.env.FIREBASE_APP_ID,
};

module.exports = ({ config } = {}) => {
  const mergedExpo = {
    ...(appJson.expo ?? {}),
    ...(config?.expo ?? {}),
  };

  const mergedExtra = {
    ...(mergedExpo.extra ?? {}),
    ...(config?.expo?.extra ?? {}),
    ...envEntries,
  };

  return {
    ...appJson,
    expo: {
      ...mergedExpo,
      extra: mergedExtra,
    },
  };
};
