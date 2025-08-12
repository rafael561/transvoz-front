export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/api/v1/auth/login',
    REGISTER: '/api/v1/auth/register',
    LOGOUT: '/api/v1/auth/logout',
    ME: '/api/v1/auth/me',
    REFRESH: '/api/v1/auth/refresh',
  },
  AUDIO: {
    UPLOAD: '/api/v1/audio/upload',
    LIST: '/api/v1/audio',
    GET: (id: string) => `/api/v1/audio/${id}`,
  },
  TRANSCRIPTIONS: {
    LIST: '/api/v1/transcriptions',
    CREATE: '/api/v1/transcriptions',
    GET: (id: string) => `/api/v1/transcriptions/${id}`,
    DELETE: (id: string) => `/api/v1/transcriptions/${id}`,
    SEARCH: '/api/v1/transcriptions/search',
    EXPORT_TEXT: (id: string) => `/api/v1/transcriptions/${id}/export/text`,
    EXPORT_SRT: (id: string) => `/api/v1/transcriptions/${id}/export/srt`,
    EXPORT_JSON: (id: string) => `/api/v1/transcriptions/${id}/export/json`,
  },
  USERS: {
    PROFILE: '/api/v1/users/profile',
  },
} as const;

export const AUDIO_FORMATS = {
  SUPPORTED: ['audio/mpeg', 'audio/wav', 'audio/mp4', 'audio/flac', 'audio/aac', 'audio/ogg'],
  EXTENSIONS: ['.mp3', '.wav', '.m4a', '.flac', '.aac', '.ogg'],
  MAX_SIZE: 200 * 1024 * 1024, // 200MB
  MAX_DURATION: 4 * 60 * 60, // 4 hours in seconds
} as const;

export const TRANSCRIPTION_STATUS = {
  PENDING: 'PENDING',
  PROCESSING: 'PROCESSING',
  COMPLETED: 'COMPLETED',
  FAILED: 'FAILED',
  CANCELLED: 'CANCELLED',
} as const;

export const THEME_OPTIONS = {
  LIGHT: 'light',
  DARK: 'dark',
  SYSTEM: 'system',
} as const;

export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  MAX_PAGE_SIZE: 100,
} as const;

export const STORAGE_KEYS = {
  AUTH_TOKEN: 'transvoz-auth-token',
  REFRESH_TOKEN: 'transvoz-refresh-token',
  USER: 'transvoz-user',
  THEME: 'transvoz-theme',
  UPLOAD_QUEUE: 'transvoz-upload-queue',
} as const;

export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Erro de conexão. Verifique sua internet.',
  UNAUTHORIZED: 'Sessão expirada. Faça login novamente.',
  FILE_TOO_LARGE: 'Arquivo muito grande. Máximo 200MB.',
  INVALID_FILE_TYPE: 'Tipo de arquivo não suportado.',
  UPLOAD_FAILED: 'Falha no upload. Tente novamente.',
  TRANSCRIPTION_FAILED: 'Falha na transcrição. Tente novamente.',
  GENERIC_ERROR: 'Ops! Algo deu errado. Tente novamente.',
} as const;
