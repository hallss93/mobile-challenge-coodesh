import admin from 'firebase-admin';
import dotenv from 'dotenv';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const envPath = path.join(__dirname, '..', '.env');
dotenv.config({ path: envPath });

const WORDS_PATH = path.join(__dirname, '../assets/words.json');
const SERVICE_ACCOUNT_PATH = path.join(
  __dirname,
  '../firebase-adminsdk.json',
);

const DAILY_LIMIT = Number(process.env.FIREBASE_DAILY_WRITE_LIMIT ?? '15000');
const offsetArg = process.argv.find((arg) => arg.startsWith('--offset='));
const offsetEnvRaw = process.env.FIREBASE_IMPORT_OFFSET;
const offsetEnv =
  offsetEnvRaw === undefined ? null : Number(offsetEnvRaw);
const startOffset = (() => {
  if (offsetArg) {
    const [, value] = offsetArg.split('=');
    const parsed = Number(value ?? '');
    if (Number.isNaN(parsed)) {
      throw new TypeError(`Offset inválido: ${value}`);
    }
    return parsed;
  }

  if (offsetEnv === null) {
    return 0;
  }

  if (Number.isNaN(offsetEnv)) {
    throw new TypeError('FIREBASE_IMPORT_OFFSET precisa ser um número válido.');
  }

  return offsetEnv;
})();

function validateEnvironment() {
  if (Number.isNaN(DAILY_LIMIT) || DAILY_LIMIT <= 0) {
    throw new TypeError('FIREBASE_DAILY_WRITE_LIMIT precisa ser um número positivo.');
  }

  if (startOffset < 0) {
    throw new RangeError('O offset precisa ser um número inteiro maior ou igual a zero.');
  }

  if (!fs.existsSync(SERVICE_ACCOUNT_PATH)) {
    throw new Error(`Arquivo de credenciais não encontrado em ${SERVICE_ACCOUNT_PATH}`);
  }
}

function chunkArray(items, size) {
  const chunks = [];
  for (let index = 0; index < items.length; index += size) {
    chunks.push(items.slice(index, index + size));
  }
  return chunks;
}

async function importWords() {
  validateEnvironment();

  const serviceAccount = JSON.parse(fs.readFileSync(SERVICE_ACCOUNT_PATH, 'utf-8'));
  const dictionary = JSON.parse(fs.readFileSync(WORDS_PATH, 'utf-8'));
  const terms = Object.keys(dictionary).sort((current, next) =>
    current.localeCompare(next),
  );

  const wordsToImport = terms.slice(startOffset, startOffset + DAILY_LIMIT);

  if (wordsToImport.length === 0) {
    console.log('Não há palavras para importar com o offset e limite configurados.');
    return;
  }

  if (!admin.apps.length) {
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });
  }

  const db = admin.firestore();
  const chunked = chunkArray(wordsToImport, 500);

  let written = 0;
  for (const batch of chunked) {
    const batchWrite = db.batch();
    batch.forEach((term) => {
      const docRef = db.collection('words').doc(term);
      batchWrite.set(docRef, {
        term,
        importedAt: admin.firestore.FieldValue.serverTimestamp(),
        source: 'initial-wordlist',
      });
    });
    await batchWrite.commit();
    written += batch.length;
    console.log(`Commit de ${batch.length} termos (total até agora: ${written}).`);
  }

  console.log(`Importação concluída: ${written} palavras adicionadas a partir do offset ${startOffset}.`);

  if (startOffset + written < terms.length) {
    console.log(
      `Restam ${terms.length - (startOffset + written)} termos. Reexecute com --offset=${startOffset + written} para continuar.`,
    );
  }
}

try {
  await importWords();
} catch (error) {
  console.error('Erro ao importar palavras:', error);
  process.exit(1);
}
