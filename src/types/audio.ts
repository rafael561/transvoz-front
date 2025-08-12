export interface AudioUploadResponse {
  id: string;
  originalFilename: string;
  fileSize: number;
  mimeType: string;
  durationSeconds?: number;
  uploadedAt: string;
}

export interface TranscriptionRequest {
  audioId: string;
  language?: string;
  enableDiarization?: boolean;
  maxSpeakers?: number;
}

export interface TranscriptionResponse {
  id: string;
  audioId: string;
  status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'CANCELLED';
  fullText?: string;
  languageDetected?: string;
  confidenceScore?: number;
  processingTimeSeconds?: number;
  errorMessage?: string;
  speakers?: SpeakerSegment[];
  createdAt: string;
  updatedAt: string;
  webhookReceivedAt?: string;
}

export interface SpeakerSegment {
  id: string;
  speakerId: string;
  speakerLabel?: string;
  startTime: number;
  endTime: number;
  text: string;
  confidenceScore?: number;
}
