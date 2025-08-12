export interface TranscriptionRequest {
  audioId: string;
  language?: string;
  enableDiarization?: boolean;
  maxSpeakers?: number;
  customVocabulary?: string[];
  punctuation?: boolean;
  profanityFilter?: boolean;
  speakerLabels?: Record<string, string>;
}

export interface TranscriptionResponse {
  id: string;
  audioId: string;
  userId: string;
  status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'CANCELLED';
  fullText?: string;
  languageDetected?: string;
  confidenceScore?: number;
  processingTimeSeconds?: number;
  errorMessage?: string;
  speakers?: SpeakerSegment[];
  metadata?: TranscriptionMetadata;
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
  webhookReceivedAt?: string;
}

export interface SpeakerSegment {
  id: string;
  speakerId: string;
  speakerLabel?: string;
  startTime: number; // seconds
  endTime: number; // seconds
  text: string;
  confidenceScore?: number;
  words?: WordSegment[];
}

export interface WordSegment {
  word: string;
  startTime: number;
  endTime: number;
  confidenceScore?: number;
  punctuation?: string;
}

export interface TranscriptionMetadata {
  totalWords: number;
  totalSpeakers: number;
  averageConfidence: number;
  processingModel: string;
  processingVersion: string;
  audioDuration: number;
  audioSampleRate: number;
  audioChannels: number;
  customVocabularyUsed?: string[];
  languageConfidence?: number;
}

export interface TranscriptionSearchRequest {
  query: string;
  userId?: string;
  status?: string;
  dateFrom?: string;
  dateTo?: string;
  page?: number;
  limit?: number;
  includeContent?: boolean;
}

export interface TranscriptionSearchResult {
  transcription: TranscriptionResponse;
  matches: SearchMatch[];
  score: number;
}

export interface SearchMatch {
  text: string;
  startTime: number;
  endTime: number;
  speakerId?: string;
  context: string;
  highlightedText: string;
}

export interface TranscriptionExport {
  format: 'text' | 'srt' | 'json' | 'vtt' | 'pdf' | 'docx';
  includeSpeakers: boolean;
  includeTimestamps: boolean;
  includeConfidence: boolean;
  speakerNames?: Record<string, string>;
}

export interface TranscriptionStats {
  total: number;
  pending: number;
  processing: number;
  completed: number;
  failed: number;
  cancelled: number;
  totalDuration: number;
  averageProcessingTime: number;
  averageConfidenceScore: number;
}

// WebSocket events for real-time updates
export interface TranscriptionStatusUpdate {
  transcriptionId: string;
  status: TranscriptionResponse['status'];
  progress?: number;
  estimatedTimeRemaining?: number;
  error?: string;
}

export interface TranscriptionProgressUpdate {
  transcriptionId: string;
  progress: number;
  stage: 'uploading' | 'preprocessing' | 'transcribing' | 'diarizing' | 'postprocessing';
  currentSpeaker?: number;
  totalSpeakers?: number;
}

// Filters and sorting
export interface TranscriptionFilters {
  status?: string;
  dateFrom?: string;
  dateTo?: string;
  search?: string;
  speakerCount?: number;
  minDuration?: number;
  maxDuration?: number;
  minConfidence?: number;
  language?: string;
}

export interface TranscriptionSortOptions {
  field: 'createdAt' | 'updatedAt' | 'processingTime' | 'confidenceScore' | 'duration';
  direction: 'asc' | 'desc';
}

// Batch operations
export interface BatchTranscriptionRequest {
  audioIds: string[];
  options: Omit<TranscriptionRequest, 'audioId'>;
}

export interface BatchTranscriptionResponse {
  transcriptionIds: string[];
  failedItems: {
    audioId: string;
    error: string;
  }[];
}

// Analytics
export interface TranscriptionAnalytics {
  transcriptionId: string;
  wordFrequency: Record<string, number>;
  speakerStats: {
    speakerId: string;
    totalTime: number;
    wordCount: number;
    averageConfidence: number;
  }[];
  sentimentAnalysis?: {
    overall: 'positive' | 'negative' | 'neutral';
    confidence: number;
    segments: {
      startTime: number;
      endTime: number;
      sentiment: 'positive' | 'negative' | 'neutral';
      confidence: number;
    }[];
  };
  keyPhrases?: string[];
  topics?: {
    name: string;
    confidence: number;
    keywords: string[];
  }[];
}
