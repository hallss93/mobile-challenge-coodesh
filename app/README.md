## Sobre o app

Este pacote Expo/React Native entrega a interface móvel do desafio: lista paginada de palavras, favoritos, histórico e carregamento das definições via Free Dictionary API. O catálogo de termos pode vir do Firestore (coleção `words`) ou do JSON local (`assets/words.json`) e o app mantém o histórico/favoritos em `AsyncStorage` para funcionar offline. A UI inclui busca com placeholders, chips de histórico, cards de palavra, indicadores de favoritos e botões de ação para detalhes, além da tela de WordDetail com phonetics, significados e reprodução de áudio. O fluxo de autenticação com Supabase garante que favoritos e histórico fiquem associados ao usuário logado (Diferencial 4).

### Tecnologias principais

- React Native + Expo
- Firebase Firestore (Firestore Client + script de importação Node)
- Axios para a Free Dictionary API
- AsyncStorage para histórico/favoritos
- Vitest e ESLint para testes/qualidade

### Estrutura da solução

- Contextos (`AuthProvider`, `FavoritesProvider` e `useWordHistory`) centralizam sessão, favoritos e histórico.
- `WordRepository` abstrai leitura/escrita em AsyncStorage sincronizada com Supabase (`favorites` e `history` por `user_id`).
- Tela `WordListScreen` combina top bar com avatar/menu, busca, cards, histórico recente, placeholders e scroll infinito.
- Detalhes exibem `MeaningList`, botão “Ouvir”, controle de favoritos e acesso ao histórico gravado para o termo.
- O app utiliza `react-i18next` + `expo-localization` para suportar múltiplos idiomas (inglês e português) e facilitar a expansão para outros idiomas.

## Como rodar

1. `cd app`
2. Copie `.env.example` para `.env` e configure as variáveis:
   - `DICTIONARY_BASE_URL` (mantido no padrão `https://api.dictionaryapi.dev/api/v2`)
   - `FIREBASE_API_KEY`, `FIREBASE_AUTH_DOMAIN`, `FIREBASE_PROJECT_ID`, `FIREBASE_APP_ID`
   - `FIREBASE_STORAGE_BUCKET`, `FIREBASE_MESSAGING_SENDER_ID` (opcional, somente se usar Storage/Cloud Messaging)
   - `FIREBASE_DAILY_WRITE_LIMIT` (sugestão: `15000`, para manter margem abaixo do limite Spark)
   - `SUPABASE_URL` e `SUPABASE_ANON_KEY` para autenticação (login/cadastro) com o Supabase
3. Reinicie o bundler sempre que alterar `.env` porque `app.config.js` injeta essas chaves no Expo.
4. Instale dependências: `npm install`
5. Rodar o app: `npm start`, `npm run android` ou `npm run ios`
6. Lints/testes: `npm run lint` / `npm run test`

## Como gerar um build

1. Instale e configure o EAS CLI:
   ```bash
   npm install -g eas-cli
   eas login
   eas build:configure
   ```
   O comando `build:configure` cria o `eas.json` e solicita as credenciais (keystore Android).
2. Rode o build de produção:
   ```bash
   eas build -p android --profile production --type apk
   ```
3. Quando terminar, baixe o APK pela URL fornecida no terminal ou no <https://expo.dev/accounts>.
4. Instale o arquivo em outro aparelho com `adb install nome.apk` ou copie o APK para o dispositivo.
5. Para builds no iOS você precisaria de uma conta Apple e certificados, mas o fluxo é semelhante usando `eas build -p ios`.

## Autenticação

- O app usa Supabase para autenticação e só libera o acesso aos favoritos/histórico após o login.
- As telas de login/cadastro exibem carregadores e mensagens de erro automáticas; ao cadastrar, o Supabase pode pedir confirmação por e-mail.
- Use as variáveis `SUPABASE_URL` e `SUPABASE_ANON_KEY` para o `supabase-js` se conectar ao projeto. Sem elas o alerta “Supabase url ou chave anônima não configuradas” aparece no console.

## Supabase schema

Antes de rodar o app, crie as tabelas do Supabase manualmente (SQL Editor) com os comandos abaixo:

```sql
create table if not exists favorites (
  user_id uuid not null references auth.users(id),
  word_id text not null,
  term text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, word_id)
);

create table if not exists history (
  user_id uuid not null references auth.users(id),
  word_id text not null,
  term text not null,
  viewed_at timestamptz not null default now()
);

create index if not exists history_user_viewed_at_idx on history (user_id, viewed_at desc);
```

Se a função `public.run_sql` não existir, execute uma vez o bloco abaixo no mesmo SQL Editor:

```sql
CREATE OR REPLACE FUNCTION public.run_sql(sql text)
RETURNS void
LANGUAGE plpgsql
AS $$
BEGIN
  EXECUTE sql;
END;
$$;
```

## Catálogo de palavras

- O hook `useWordCatalog` consulta `collection('words')` ordenada por `term` em páginas de 24 termos. Como alternativa, o script de importação (`scripts/importFirebaseWords.mjs`) pode ler o `assets/words.json` e gravar no Firestore, ou a própria lista pode ser consumida localmente sem conexão.
- A coleção precisa permitir leitura pública (ex.: regra `allow read: if true; allow write: if false;`) ou ser acessível a partir de uma autenticação aplicada ao app.
- Enquanto o Firestore carrega, o componente mostra loaders, placeholders e evita duplicar chamadas; a navegação usa o `useInfiniteWordSearch` com `IntersectionObserver` (web) e `onEndReached` como fallback.

## Importação inicial (carga de palavras)

1. Configure o Firebase seguindo a documentação oficial e copie o objeto configurado (`apiKey`, `authDomain`, `projectId`, `appId`, etc.) para o `.env`.
2. Adicione o JSON de service account (ex.: `app/firebase-adminsdk.json`) para autenticidade administrativa necessária pelo script.
3. Garanta que `app/assets/words.json` esteja atualizado (se tiver ajustes, use o arquivo original como fonte).
4. Execute `npm run import:firebase-words -- --offset=0`. O script lê `words.json`, ordena os termos e grava lotes de 500 documentos respeitando o limite `FIREBASE_DAILY_WRITE_LIMIT`.
5. Quando a base superar 15.000 palavras, repita o comando com `--offset=N` ou defina `FIREBASE_IMPORT_OFFSET` para continuar do ponto certo sem ultrapassar o limite diário de 20.000 gravações do plano Spark.

## Considerações

- Os favoritos e o histórico são gerenciados por um contexto React (`FavoritesProvider` + `useFavorites`) e persistem em `AsyncStorage`, permitindo adicionar/remover termos tanto na lista quanto na tela de detalhes.
- A tela `FavoriteWordsScreen` exibe a lista persistida com cards, animação na remoção e navega para os detalhes e o `HistoryScreen` lista todas as visitas, incluindo o botão “Limpar histórico”.
- As definições seguem vindo da `Free Dictionary API` com cache em `core/cache/localCache.ts` e o `MeaningList` reutilizável organiza interpretações, exemplos e sinônimos.
- A interface usa um tab bar inferior fixo (Home, Favoritos, Histórico) para navegar entre áreas, além de botões transparentes para favoritar, ouvir e acessar detalhes.
- Há um botão “Ouvir” na tela de detalhes que usa `expo-speech`, mostrando estado de reprodução/erro, e um ícone de coração ao lado do título para marcar favoritos rapidamente.
