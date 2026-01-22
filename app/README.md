## Sobre o app

Este pacote Expo/React Native entrega a interface móvel do desafio: lista paginada de palavras, favoritos, histórico e carregamento das definições via Free Dictionary API. O catálogo de termos é gerenciado no Firestore (coleção `words`) e o app consome esse backend enquanto mantém histórico/favoritos em `AsyncStorage`.

### Tecnologias principais

- React Native + Expo
- Firebase Firestore (Firestore Client + script de importação Node)
- Axios para a Free Dictionary API
- AsyncStorage para histórico/favoritos
- Vitest e ESLint para testes/qualidade

## Como rodar

1. `cd app`
2. Copie `.env.example` para `.env` e configure as variáveis:
   - `DICTIONARY_BASE_URL` (mantido no padrão `https://api.dictionaryapi.dev/api/v2`)
   - `FIREBASE_API_KEY`, `FIREBASE_AUTH_DOMAIN`, `FIREBASE_PROJECT_ID`, `FIREBASE_APP_ID`
   - `FIREBASE_DAILY_WRITE_LIMIT` (sugestão: `15000`, para manter margem abaixo do limite Spark)
   - (opcional) `FIREBASE_STORAGE_BUCKET`, `FIREBASE_MESSAGING_SENDER_ID`, `FIREBASE_IMPORT_OFFSET`
3. Reinicie o bundler sempre que alterar `.env` porque `app.config.js` injeta essas chaves no Expo.
4. Instale dependências: `npm install`
5. Rodar o app: `npm start`, `npm run android` ou `npm run ios`
6. Lints/testes: `npm run lint` / `npm run test`

## Catálogo Firestore

- O hook `useWordCatalog` consulta `collection('words')` ordenada por `term` em páginas de 24 termos.
- A coleção precisa permitir leitura pública (ex.: regra `allow read: if true; allow write: if false;`) ou ser acessível a partir de uma autenticação aplicada ao app.
- Enquanto o Firestore carrega, o componente mostra loaders e evita duplicar chamadas.

## Importação inicial (carga de palavras)

1. Configure o Firebase seguindo a documentação oficial e copie o objeto configurado (`apiKey`, `authDomain`, `projectId`, `appId`, etc.) para o `.env`.
2. Adicione o JSON de service account (ex.: `app/firebase-adminsdk.json`) para autenticidade administrativa necessária pelo script.
3. Garanta que `app/assets/words.json` esteja atualizado (se tiver ajustes, use o arquivo original como fonte).
4. Execute `npm run import:firebase-words -- --offset=0`. O script lê `words.json`, ordena os termos e grava lotes de 500 documentos respeitando o limite `FIREBASE_DAILY_WRITE_LIMIT`.
5. Quando a base superar 15.000 palavras, repita o comando com `--offset=N` ou defina `FIREBASE_IMPORT_OFFSET` para continuar do ponto certo sem ultrapassar o limite diário de 20.000 gravações do plano Spark.

## Considerações

- Histórico e favoritos permanecem locais em `AsyncStorage` para garantir uso offline.
- As definições continuam vindo da `Free Dictionary API`, com cache via `core/cache/localCache.ts`.
- O script de importação é assíncrono e faz validações de limites e offsets para não exceder o plano gratuito do Firebase.
- A interface usa cartões elevados, chips e um header escuro com textos claros, reforçando o visual moderno centrado na palavra em foco.
- Há uma barra de busca logo abaixo do hero que filtra os termos já carregados, o que facilita encontrar palavras específicas antes mesmo de abrir os detalhes.
