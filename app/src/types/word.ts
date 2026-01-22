export type Phonetic = {
  text?: string;
  audio?: string;
};

export type Meaning = {
  partOfSpeech: string;
  definitions: Definition[];
};

export type Definition = {
  definition: string;
  example?: string;
  synonyms?: string[];
  antonyms?: string[];
};

export type Word = {
  id: string;
  word: string;
  phonetics: Phonetic[];
  meanings: Meaning[];
  favorite?: boolean;
};
