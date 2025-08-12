'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { TranscriptionResponse } from '@/types/transcription';
import { Users, Clock, Copy, Search } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

interface TranscriptionDetailProps {
  transcription: TranscriptionResponse;
}

export function TranscriptionDetail({ transcription }: TranscriptionDetailProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpeaker, setSelectedSpeaker] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setMessage('Texto copiado para a área de transferência!');
      setTimeout(() => setMessage(null), 3000);
    });
  };

  const filteredSegments = transcription.speakers?.filter(segment => {
    const matchesSearch = !searchTerm || 
      segment.text.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpeaker = !selectedSpeaker || 
      segment.speakerId === selectedSpeaker;
    
    return matchesSearch && matchesSpeaker;
  }) || [];

  const uniqueSpeakers = Array.from(
    new Set(transcription.speakers?.map(s => s.speakerId) || [])
  );

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const speakerColors = [
    'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
    'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
    'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
    'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300',
    'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-300',
  ];

  return (
    <div className="space-y-6">
      {/* Message Toast */}
      {message && (
        <div className="fixed top-4 right-4 bg-green-100 text-green-800 px-4 py-2 rounded-lg border border-green-200 z-50">
          {message}
        </div>
      )}

      {/* Controls */}
      <Card className="p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar no texto..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Speaker Filter */}
          <div className="flex gap-2 flex-wrap">
            <Button
              variant={selectedSpeaker === null ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedSpeaker(null)}
            >
              Todos
            </Button>
            {uniqueSpeakers.map((speakerId, index) => (
              <Button
                key={speakerId}
                variant={selectedSpeaker === speakerId ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedSpeaker(speakerId)}
                className={cn(
                  selectedSpeaker !== speakerId && speakerColors[index % speakerColors.length]
                )}
              >
                <Users className="h-3 w-3 mr-1" />
                {speakerId}
              </Button>
            ))}
          </div>
        </div>
      </Card>

      {/* Full Text */}
      {transcription.fullText && (
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Texto Completo</h2>
            <Button
              variant="outline"
              size="sm"
              onClick={() => copyToClipboard(transcription.fullText!)}
            >
              <Copy className="h-4 w-4 mr-2" />
              Copiar
            </Button>
          </div>
          <div className="prose max-w-none">
            <p className="text-sm leading-relaxed whitespace-pre-wrap">
              {transcription.fullText}
            </p>
          </div>
        </Card>
      )}

      {/* Speaker Segments */}
      {transcription.speakers && transcription.speakers.length > 0 && (
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Separação por Falantes</h2>
            <div className="text-sm text-muted-foreground">
              {filteredSegments.length} de {transcription.speakers.length} segmentos
            </div>
          </div>

          <div className="space-y-4">
            {filteredSegments.map((segment, index) => (
              <div key={segment.id} className="flex gap-4">
                <div className="flex-shrink-0 w-20 text-center">
                  <Badge 
                    className={cn(
                      'mb-2',
                      speakerColors[uniqueSpeakers.indexOf(segment.speakerId) % speakerColors.length]
                    )}
                  >
                    {segment.speakerLabel || segment.speakerId}
                  </Badge>
                  <div className="text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {formatTime(segment.startTime)}
                    </div>
                    <div>-</div>
                    <div>{formatTime(segment.endTime)}</div>
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="bg-muted/50 rounded-lg p-4 relative group">
                    <p className="text-sm leading-relaxed">
                      {searchTerm ? (
                        <span
                          dangerouslySetInnerHTML={{
                            __html: segment.text.replace(
                              new RegExp(`(${searchTerm})`, 'gi'),
                              '<mark class="bg-yellow-200 dark:bg-yellow-800">$1</mark>'
                            )
                          }}
                        />
                      ) : (
                        segment.text
                      )}
                    </p>
                    
                    {segment.confidenceScore && (
                      <div className="text-xs text-muted-foreground mt-2">
                        Confiança: {(segment.confidenceScore * 100).toFixed(1)}%
                      </div>
                    )}

                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(segment.text)}
                      className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Copy className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}

            {filteredSegments.length === 0 && (
              <div className="text-center py-8">
                <p className="text-muted-foreground">
                  {searchTerm || selectedSpeaker 
                    ? 'Nenhum segmento encontrado com os filtros aplicados.'
                    : 'Nenhum segmento de falante encontrado.'
                  }
                </p>
              </div>
            )}
          </div>
        </Card>
      )}
    </div>
  );
}
