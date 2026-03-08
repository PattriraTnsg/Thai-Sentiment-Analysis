export interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  sentiment?: SentimentResult;
}

export interface SentimentResult {
  label: string;        // "Positive 😊" / "Neutral 😐" / "Negative 😠"
  label_en: string;     // "positive" / "neutral" / "negative"
  label_id: number;     // 0 / 1 / 2
  confidence: number;   // 0.0 – 1.0
  probabilities: {
    'Positive 😊': number;
    'Neutral 😐': number;
    'Negative 😠': number;
  };
}
