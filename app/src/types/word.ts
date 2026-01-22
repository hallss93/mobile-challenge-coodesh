export type Phonetic = {
  text: string;
  audio?: string;
};

export type Meaning = {
  partOfSpeech: string;
  definitions: string[];
  examples?: string[];
  synonyms?: string[];
};

export type Word = {
  id: string;
  word: string;
  phonetics: Phonetic[];
  meanings: Meaning[];
  favorite?: boolean;
};
