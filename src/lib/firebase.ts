import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { initializeAppCheck, ReCaptchaV3Provider } from 'firebase/app-check';
import { getFunctions } from 'firebase/functions';
import firebaseConfig from '../../firebase-applet-config.json';

// Only imported by lazily-loaded pages (Blogs, Contact submit, Admin), so the
// Firebase SDK stays out of the main bundle.
export const app = initializeApp(firebaseConfig);

// App Check (reCAPTCHA v3). Set VITE_RECAPTCHA_SITE_KEY at build time; the lead functions
// reject calls without a valid App Check token.
const siteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY as string | undefined;
if (siteKey) {
  initializeAppCheck(app, { provider: new ReCaptchaV3Provider(siteKey), isTokenAutoRefreshEnabled: true });
}

// Initialize Firestore on the custom database ID provided in config
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);

// Cloud Functions live in asia-south1 (see functions/index.js).
export const functions = getFunctions(app, 'asia-south1');
