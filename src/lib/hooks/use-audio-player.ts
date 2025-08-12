'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { apiClient } from '@/lib/api/client';

interface AudioPlayerState {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  isLoading: boolean;
  audioUrl: string | null;
}

export function useAudioPlayer(audioId: string) {
  const [state, setState] = useState<AudioPlayerState>({
    isPlaying: false,
    currentTime: 0,
    duration: 0,
    volume: 1,
    isMuted: false,
    isLoading: true,
    audioUrl: null,
  });

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Load audio URL
  useEffect(() => {
    const loadAudio = async () => {
      try {
        setState(prev => ({ ...prev, isLoading: true }));
        
        // Get audio URL from API
        const response = await apiClient.get<{ url: string }>(`/api/v1/audio/${audioId}`);
        
        setState(prev => ({
          ...prev,
          audioUrl: response.url,
          isLoading: false,
        }));
      } catch (error) {
        console.error('Failed to load audio:', error);
        setState(prev => ({ ...prev, isLoading: false }));
      }
    };

    if (audioId) {
      loadAudio();
    }
  }, [audioId]);

  // Create audio element when URL is available
  useEffect(() => {
    if (state.audioUrl && !audioRef.current) {
      const audio = new Audio(state.audioUrl);
      audioRef.current = audio;

      audio.addEventListener('loadedmetadata', () => {
        setState(prev => ({ ...prev, duration: audio.duration }));
      });

      audio.addEventListener('ended', () => {
        setState(prev => ({ ...prev, isPlaying: false }));
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
        }
      });

      audio.addEventListener('error', (e) => {
        console.error('Audio error:', e);
        setState(prev => ({ ...prev, isPlaying: false }));
      });
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [state.audioUrl]);

  // Update current time
  const startTimeUpdate = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    
    intervalRef.current = setInterval(() => {
      if (audioRef.current) {
        setState(prev => ({
          ...prev,
          currentTime: audioRef.current?.currentTime || 0,
        }));
      }
    }, 100);
  }, []);

  const stopTimeUpdate = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const play = useCallback(async () => {
    if (audioRef.current) {
      try {
        await audioRef.current.play();
        setState(prev => ({ ...prev, isPlaying: true }));
        startTimeUpdate();
      } catch (error) {
        console.error('Failed to play audio:', error);
      }
    }
  }, [startTimeUpdate]);

  const pause = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      setState(prev => ({ ...prev, isPlaying: false }));
      stopTimeUpdate();
    }
  }, [stopTimeUpdate]);

  const seekTo = useCallback((time: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setState(prev => ({ ...prev, currentTime: time }));
    }
  }, []);

  const setVolume = useCallback((volume: number) => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
      setState(prev => ({ ...prev, volume, isMuted: false }));
    }
  }, []);

  const toggleMute = useCallback(() => {
    if (audioRef.current) {
      const newMuted = !state.isMuted;
      audioRef.current.muted = newMuted;
      setState(prev => ({ ...prev, isMuted: newMuted }));
    }
  }, [state.isMuted]);

  const skipBackward = useCallback(() => {
    seekTo(Math.max(0, state.currentTime - 10));
  }, [seekTo, state.currentTime]);

  const skipForward = useCallback(() => {
    seekTo(Math.min(state.duration, state.currentTime + 10));
  }, [seekTo, state.currentTime, state.duration]);

  return {
    ...state,
    play,
    pause,
    seekTo,
    setVolume,
    toggleMute,
    skipBackward,
    skipForward,
  };
}
