import { initializeApp } from 'firebase/app';
import { getFirestore, Firestore } from 'firebase/firestore';
import Constants from 'expo-constants';

const expoExtra = (Constants.expoConfig?.extra ?? {}) as Record<string, string | undefined>;

const firebaseConfig = {
  apiKey: expoExtra.FIREBASE_API_KEY ?? '',
  authDomain: expoExtra.FIREBASE_AUTH_DOMAIN ?? '',
  projectId: expoExtra.FIREBASE_PROJECT_ID ?? '',
  storageBucket: expoExtra.FIREBASE_STORAGE_BUCKET ?? '',
  messagingSenderId: expoExtra.FIREBASE_MESSAGING_SENDER_ID ?? '',
  appId: expoExtra.FIREBASE_APP_ID ?? '',
};

const requiredKeys = ['apiKey', 'authDomain', 'projectId', 'appId'] as const;
const missingRequired = requiredKeys.filter((key) => !firebaseConfig[key]);

if (missingRequired.length > 0) {
  throw new Error(
    `Não foi possível inicializar o Firebase - configure: ${missingRequired.join(', ')}`,
  );
}

const app = initializeApp(firebaseConfig);

export const firestore: Firestore = getFirestore(app);
