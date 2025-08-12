'use client';

import { useState, useRef, useEffect } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { SpeakerSegment } from '@/types/transcription';
import { Play, Pause } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

interface SpeakerTimelineProps {
  segments: SpeakerSegment[];
  duration: number;
  currentTime: number;
  onSeek: (time: number) => void;
  isPlaying: boolean;
  className?: string;
}

export function SpeakerTimeline({
  segments,
  duration,
  currentTime,
  onSeek,
  isPlaying,
  className,
}: SpeakerTimelineProps) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const [hoveredSegment, setHoveredSegment] = useState<string | null>(null);

  const speakerColors = [
    'bg-blue-500',
    'bg-green-500',
    'bg-yellow-500',
    'bg-red-500',
    'bg-purple-500',
    'bg-pink-500',
  ];

  const uniqueSpeakers = Array.from(
    new Set(segments.map(s => s.speakerId))
  );

  const handleTimelineClick = (event: React.MouseEvent) => {
    if (timelineRef.current) {
      const rect = timelineRef.current.getBoundingClientRect();
      const clickX = event.clientX - rect.left;
      const timelineWidth = rect.width;
      const clickTime = (clickX / timelineWidth) * duration;
      onSeek(clickTime);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getSegmentWidth = (segment: SpeakerSegment) => {
    return ((segment.endTime - segment.startTime) / duration) * 100;
  };

  const getSegmentLeft = (segment: SpeakerSegment) => {
    return (segment.startTime / duration) * 100;
  };

  const getCurrentTimePosition = () => {
    return (currentTime / duration) * 100;
  };

  return (
    <div className={cn('space-y-4', className)}>
      {/* Speaker Legend */}
      <div className="flex flex-wrap gap-2">
        {uniqueSpeakers.map((speakerId, index) => (
          <Badge
            key={speakerId}
            variant="outline"
            className={cn(
              'flex items-center gap-2',
              hoveredSegment && segments.find(s => s.id === hoveredSegment)?.speakerId !== speakerId
                ? 'opacity-50'
                : ''
            )}
          >
            <div
              className={cn(
                'w-3 h-3 rounded-full',
                speakerColors[index % speakerColors.length]
              )}
            />
            {speakerId}
          </Badge>
        ))}
      </div>

      {/* Timeline */}
      <div className="space-y-2">
        <div
          ref={timelineRef}
          className="relative h-12 bg-muted rounded-lg cursor-pointer overflow-hidden"
          onClick={handleTimelineClick}
        >
          {/* Speaker Segments */}
          {segments.map((segment, index) => {
            const speakerIndex = uniqueSpeakers.indexOf(segment.speakerId);
            const isHovered = hoveredSegment === segment.id;
            
            return (
              <div
                key={segment.id}
                className={cn(
                  'absolute top-0 h-full transition-all duration-200 hover:brightness-110 group',
                  speakerColors[speakerIndex % speakerColors.length],
                  isHovered ? 'z-10 brightness-110' : 'z-0'
                )}
                style={{
                  left: `${getSegmentLeft(segment)}%`,
                  width: `${getSegmentWidth(segment)}%`,
                }}
                onMouseEnter={() => setHoveredSegment(segment.id)}
                onMouseLeave={() => setHoveredSegment(null)}
                onClick={(e) => {
                  e.stopPropagation();
                  onSeek(segment.startTime);
                }}
              >
                {/* Tooltip */}
                {isHovered && (
                  <div className="absolute -top-20 left-1/2 transform -translate-x-1/2 bg-popover text-popover-foreground p-3 rounded-lg shadow-lg border z-20 max-w-xs">
                    <div className="text-sm font-medium mb-1">
                      {segment.speakerLabel || segment.speakerId}
                    </div>
                    <div className="text-xs text-muted-foreground mb-2">
                      {formatTime(segment.startTime)} - {formatTime(segment.endTime)}
                    </div>
                    <div className="text-xs line-clamp-3">
                      {segment.text}
                    </div>
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-popover"></div>
                  </div>
                )}
              </div>
            );
          })}

          {/* Current Time Indicator */}
          <div
            className="absolute top-0 w-0.5 h-full bg-primary z-20 transition-all duration-100"
            style={{ left: `${getCurrentTimePosition()}%` }}
          >
            <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-primary rounded-full"></div>
          </div>
        </div>

        {/* Time Labels */}
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>0:00</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* Current Segment Info */}
      {hoveredSegment && (
        <div className="bg-muted/50 rounded-lg p-4">
          {(() => {
            const segment = segments.find(s => s.id === hoveredSegment);
            if (!segment) return null;
            
            return (
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Badge variant="outline">
                    {segment.speakerLabel || segment.speakerId}
                  </Badge>
                  <span className="text-sm text-muted-foreground">
                    {formatTime(segment.startTime)} - {formatTime(segment.endTime)}
                  </span>
                  {segment.confidenceScore && (
                    <span className="text-sm text-muted-foreground">
                      {(segment.confidenceScore * 100).toFixed(1)}% confiança
                    </span>
                  )}
                </div>
                <p className="text-sm">{segment.text}</p>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onSeek(segment.startTime)}
                  className="gap-2"
                >
                  {isPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                  Reproduzir Segmento
                </Button>
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
}
