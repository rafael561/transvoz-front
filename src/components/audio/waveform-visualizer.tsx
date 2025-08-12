'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils/cn';

interface WaveformVisualizerProps {
  audioUrl: string;
  currentTime?: number;
  onSeek?: (time: number) => void;
  isPlaying?: boolean;
  height?: number;
  className?: string;
}

export function WaveformVisualizer({
  audioUrl,
  currentTime = 0,
  onSeek,
  isPlaying = false,
  height = 60,
  className,
}: WaveformVisualizerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [duration, setDuration] = useState(0);
  const [waveformData, setWaveformData] = useState<number[]>([]);

  useEffect(() => {
    if (!audioUrl) return;

    const audio = new Audio(audioUrl);

    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
      generateWaveform();
    };

    const handleError = () => {
      setIsLoading(false);
      console.error('Error loading audio');
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('error', handleError);

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('error', handleError);
    };
  }, [audioUrl]);

  const generateWaveform = async () => {
    if (!audioRef.current || !containerRef.current) return;

    try {
      setIsLoading(true);
      
      // Create AudioContext for analysis
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const response = await fetch(audioUrl);
      const arrayBuffer = await response.arrayBuffer();
      const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);
      
      // Get channel data
      const channelData = audioBuffer.getChannelData(0);
      const containerWidth = containerRef.current.offsetWidth;
      const samplesPerPixel = Math.floor(channelData.length / containerWidth);
      
      // Generate waveform data
      const waveform: number[] = [];
      for (let i = 0; i < containerWidth; i++) {
        const start = i * samplesPerPixel;
        const end = Math.min(start + samplesPerPixel, channelData.length);
        
        let max = 0;
        for (let j = start; j < end; j++) {
          max = Math.max(max, Math.abs(channelData[j]));
        }
        
        waveform.push(max);
      }
      
      setWaveformData(waveform);
      setIsLoading(false);
      
      // Close AudioContext to prevent memory leaks
      audioContext.close();
    } catch (error) {
      console.error('Error generating waveform:', error);
      setIsLoading(false);
      
      // Fallback: generate dummy waveform
      const containerWidth = containerRef.current?.offsetWidth || 300;
      const dummyWaveform = Array.from({ length: containerWidth }, () => Math.random() * 0.8);
      setWaveformData(dummyWaveform);
    }
  };

  const drawWaveform = () => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container || waveformData.length === 0) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width, height: canvasHeight } = canvas;
    
    // Clear canvas
    ctx.clearRect(0, 0, width, canvasHeight);
    
    // Calculate progress position
    const progressWidth = duration > 0 ? (currentTime / duration) * width : 0;
    
    // Draw waveform
    const barWidth = Math.max(1, width / waveformData.length);
    
    waveformData.forEach((amplitude, i) => {
      const barHeight = amplitude * (canvasHeight - 4);
      const x = i * barWidth;
      const y = (canvasHeight - barHeight) / 2;
      
      // Color based on progress
      ctx.fillStyle = x < progressWidth 
        ? 'hsl(var(--primary))' 
        : 'hsl(var(--muted-foreground))';
      
      ctx.fillRect(x, y, barWidth - 1, barHeight);
    });
    
    // Draw progress line
    if (progressWidth > 0) {
      ctx.strokeStyle = 'hsl(var(--primary))';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(progressWidth, 0);
      ctx.lineTo(progressWidth, canvasHeight);
      ctx.stroke();
    }
  };

  useEffect(() => {
    drawWaveform();
  }, [waveformData, currentTime, duration]);

  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container) return;

      const { width } = container.getBoundingClientRect();
      canvas.width = width;
      canvas.height = height;
      drawWaveform();
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    return () => window.removeEventListener('resize', handleResize);
  }, [height, waveformData]);

  const handleClick = (event: React.MouseEvent) => {
    if (!containerRef.current || !onSeek || duration === 0) return;

    const rect = containerRef.current.getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const progress = clickX / rect.width;
    const time = progress * duration;
    
    onSeek(Math.max(0, Math.min(time, duration)));
  };

  return (
    <div className={cn('waveform-container relative', className)}>
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-background/80">
          <div className="animate-spin h-4 w-4 border-2 border-primary border-t-transparent rounded-full" />
        </div>
      )}
      <div
        ref={containerRef}
        className={cn(
          'w-full cursor-pointer transition-opacity',
          isLoading ? 'opacity-50' : 'opacity-100'
        )}
        style={{ height }}
        onClick={handleClick}
      >
        <canvas
          ref={canvasRef}
          className="w-full h-full"
          style={{ height }}
        />
      </div>
    </div>
  );
}
