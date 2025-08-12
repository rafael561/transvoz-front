'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ConfirmationModal } from '@/components/common/confirmation-modal';
import { 
  Play, 
  FileText, 
  Clock, 
  Calendar, 
  Users, 
  MoreHorizontal,
  Trash2,
  Download,
  Eye
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { TranscriptionResponse } from '@/types/transcription';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { cn } from '@/lib/utils/cn';

interface TranscriptionCardProps {
  transcription: TranscriptionResponse;
  onDelete?: (id: string) => void;
  onRefresh?: () => void;
}

export function TranscriptionCard({ 
  transcription, 
  onDelete, 
  onRefresh 
}: TranscriptionCardProps) {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await onDelete?.(transcription.id);
      onRefresh?.();
    } finally {
      setIsDeleting(false);
      setShowDeleteModal(false);
    }
  };

  const statusConfig = {
    PENDING: {
      color: 'secondary',
      text: 'Pendente',
      progress: 0,
    },
    PROCESSING: {
      color: 'secondary',
      text: 'Processando',
      progress: 50,
    },
    COMPLETED: {
      color: 'default',
      text: 'Concluída',
      progress: 100,
    },
    FAILED: {
      color: 'destructive',
      text: 'Falha',
      progress: 0,
    },
    CANCELLED: {
      color: 'outline',
      text: 'Cancelada',
      progress: 0,
    },
  } as const;

  const status = statusConfig[transcription.status];

  return (
    <>
      <Card className="p-6 hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-2">
              <Badge variant={status.color as any}>
                {status.text}
              </Badge>
              {transcription.confidenceScore && (
                <span className="text-sm text-muted-foreground">
                  {(transcription.confidenceScore * 100).toFixed(1)}% confiança
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                {format(new Date(transcription.createdAt), 'dd/MM/yyyy HH:mm', { locale: ptBR })}
              </div>
              
              {transcription.processingTimeSeconds && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  {transcription.processingTimeSeconds}s processamento
                </div>
              )}
              
              {transcription.speakers && transcription.speakers.length > 0 && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="h-4 w-4" />
                  {transcription.speakers.length} falantes
                </div>
              )}
            </div>

            {/* Progress for processing */}
            {transcription.status === 'PROCESSING' && (
              <div className="mb-4">
                <Progress value={status.progress} className="h-2" />
                <p className="text-xs text-muted-foreground mt-1">
                  Processando transcrição...
                </p>
              </div>
            )}

            {/* Preview text */}
            {transcription.fullText && (
              <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                {transcription.fullText.substring(0, 150)}
                {transcription.fullText.length > 150 && '...'}
              </p>
            )}

            {/* Error message */}
            {transcription.status === 'FAILED' && transcription.errorMessage && (
              <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-lg p-3 mb-4">
                <p className="text-sm text-red-600 dark:text-red-400">
                  {transcription.errorMessage}
                </p>
              </div>
            )}

            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" asChild>
                <Link href={`/transcriptions/${transcription.id}`}>
                  <Eye className="h-4 w-4 mr-2" />
                  Ver Detalhes
                </Link>
              </Button>

              {transcription.status === 'COMPLETED' && (
                <Button variant="outline" size="sm" asChild>
                  <Link href={`/api/v1/transcriptions/${transcription.id}/export/text`}>
                    <Download className="h-4 w-4 mr-2" />
                    Baixar
                  </Link>
                </Button>
              )}
            </div>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem asChild>
                <Link href={`/transcriptions/${transcription.id}`}>
                  <Eye className="h-4 w-4 mr-2" />
                  Ver Detalhes
                </Link>
              </DropdownMenuItem>
              
              {transcription.status === 'COMPLETED' && (
                <>
                  <DropdownMenuItem asChild>
                    <Link href={`/api/v1/transcriptions/${transcription.id}/export/text`}>
                      <Download className="h-4 w-4 mr-2" />
                      Baixar TXT
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href={`/api/v1/transcriptions/${transcription.id}/export/srt`}>
                      <Download className="h-4 w-4 mr-2" />
                      Baixar SRT
                    </Link>
                  </DropdownMenuItem>
                </>
              )}
              
              <DropdownMenuItem
                className="text-red-600 hover:text-red-700 hover:bg-red-50"
                onClick={() => setShowDeleteModal(true)}
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Excluir
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </Card>

      <ConfirmationModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDelete}
        title="Excluir Transcrição"
        description="Tem certeza que deseja excluir esta transcrição? Esta ação não pode ser desfeita."
        confirmText="Excluir"
        variant="destructive"
        isLoading={isDeleting}
      />
    </>
  );
}
