// Fix: Removed circular self-import which was causing declaration conflicts.

// Fix: Added type definitions for Character, SymbolInfo, and various activity-related interfaces.
export interface Character {
  name: string;
  description: string;
}

export interface SymbolInfo {
  name: string;
  description: string;
}

export interface Theme {
  name: string;
  description: string;
}

export interface StealCategory {
    category: 'Speech' | 'Thoughts' | 'Effect on others' | 'Actions' | 'Looks';
    sentence: string; 
    answer: string;
}

export interface StealCharacterData {
    character: string;
    categories: StealCategory[];
}

export interface StealData {
    characters: StealCharacterData[];
    options: string[];
}

export interface VocabOption {
  word: string;
  definition: string;
}

export interface VocabQuestion {
  question: string;
  options: VocabOption[];
  answer: string;
}

export interface StageDirectionOption {
  text: string;
  explanation: string;
}

export interface StageDirectionQuestion {
  quote: string;
  question: string;
  options: StageDirectionOption[];
  answer: string;
  explanation: string;
}

export interface CloseReadingOption {
    text: string;
    isCorrect: boolean;
    feedback?: string;
}

export interface CloseReadingQuestion {
  quote: string;
  question: string;
  options: CloseReadingOption[];
  explanation: string;
}

export interface ThenVsNowItem {
    id: number;
    text: string;
    era: 'then' | 'now';
}

export interface ReadingCompOption {
    text: string;
    isCorrect: boolean;
    feedback?: string;
}

export interface ReadingCompQuestion {
  question: string;
  options: ReadingCompOption[];
  explanation: string;
}

export interface QuoteAnalysisOption {
    text: string;
    isCorrect: boolean;
}

export interface QuoteAnalysisQuestion {
  quote: string;
  question: string;
  options: QuoteAnalysisOption[];
  explanation: string;
}
// Fix: Added GameData and Scene interfaces to be used across components.
export interface GameData {
    prompts: { text: string; answer: string }[];
    options: string[];
}

export interface Scene {
    id: string;
    title: string;
    summary: string;
    themes: string[];
    stealData: StealData;
    readingCompData: ReadingCompQuestion[];
    quote: string;
    gameData: GameData;
    reflectionPrompt: string;
}

export interface MagicSentenceFocusArea {
  id: string;
  title: string;
  techniques: string[];
  textEvidence: string[];
  modelSentences: string[];
}

export interface ChatMessage {
  sender: 'user' | 'ai';
  text: string;
}