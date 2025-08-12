'use client';

import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useTranscription } from '@/lib/hooks/use-transcriptions';
import { TranscriptionDetail } from '@/components/transcriptions/transcription-detail';
import { AudioPlayer } from '@/components/audio/audio-player';
import { ExportButtons } from '@/components/transcriptions/export-buttons';
import { LoadingSpinner } from '@/components/common/loading-spinner';
import { ConfirmationModal } from '@/components/common/confirmation-modal';
import { 
  ArrowLeft, 
  Calendar,
  Clock,
  FileText,
  Trash2,
  Users,
  AlertCircle
} from 'lucide-react';
import Link from 'next/link';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export default function TranscriptionDetailPage() {
  const params = useParams();
  const router = useRouter();
  const transcriptionId = params.id as string;
  
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const { data: transcription, isLoading, error, deleteTranscription } = useTranscription(transcriptionId);

  const handleDelete = async () => {
    const result = await deleteTranscription() as { success: boolean };
    if (result.success) {
      router.push('/transcriptions');
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <LoadingSpinner />
      </div>
    );
  }

  if (error || !transcription) {
    return (
      <Card className="p-8 text-center">
        <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
        <h3 className="text-lg font-semibold mb-2">Transcrição não encontrada</h3>
        <p className="text-muted-foreground mb-4">
          A transcrição solicitada não existe ou você não tem permissão para visualizá-la
        </p>
        <Button asChild>
          <Link href="/transcriptions">
            Voltar para Transcrições
          </Link>
        </Button>
      </Card>
    );
  }

  const statusColor = {
    PENDING: 'secondary',
    PROCESSING: 'secondary',
    COMPLETED: 'default',
    FAILED: 'destructive',
    CANCELLED: 'outline',
  } as const;

  const statusText = {
    PENDING: 'Pendente',
    PROCESSING: 'Processando',
    COMPLETED: 'Concluída',
    FAILED: 'Falha',
    CANCELLED: 'Cancelada',
  } as const;

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/transcriptions">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Voltar
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Detalhes da Transcrição</h1>
            <p className="text-muted-foreground">
              Visualize e gerencie sua transcrição
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {transcription.status === 'COMPLETED' && (
            <ExportButtons transcriptionId={transcription.id} />
          )}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowDeleteModal(true)}
            className="text-red-600 hover:text-red-700"
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Excluir
          </Button>
        </div>
      </div>

      {/* Status and Info */}
      <Card className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <Badge variant={statusColor[transcription.status]}>
                {statusText[transcription.status]}
              </Badge>
              {transcription.confidenceScore && (
                <span className="text-sm text-muted-foreground">
                  Confiança: {(transcription.confidenceScore * 100).toFixed(1)}%
                </span>
              )}
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {format(new Date(transcription.createdAt), 'dd/MM/yyyy HH:mm', { locale: ptBR })}
              </span>
              {transcription.processingTimeSeconds && (
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {transcription.processingTimeSeconds}s processamento
                </span>
              )}
              {transcription.languageDetected && (
                <span>
                  Idioma: {transcription.languageDetected.toUpperCase()}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4">
            {transcription.speakers && transcription.speakers.length > 0 && (
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Users className="h-4 w-4" />
                {transcription.speakers.length} falantes
              </div>
            )}
            {transcription.fullText && (
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <FileText className="h-4 w-4" />
                {transcription.fullText.split(' ').length} palavras
              </div>
            )}
          </div>
        </div>
      </Card>

      {/* Audio Player */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Áudio Original</h2>
        <AudioPlayer audioId={transcription.audioId} />
      </Card>

      {/* Error Message */}
      {transcription.status === 'FAILED' && transcription.errorMessage && (
        <Card className="p-6 border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950/20">
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-red-500 mt-1" />
            <div>
              <h3 className="font-semibold text-red-700 dark:text-red-400">
                Erro no Processamento
              </h3>
              <p className="text-red-600 dark:text-red-500 mt-1">
                {transcription.errorMessage}
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Transcription Content */}
      {transcription.status === 'COMPLETED' && (
        <TranscriptionDetail transcription={transcription} />
      )}

      {/* Processing State */}
      {transcription.status === 'PROCESSING' && (
        <Card className="p-8 text-center">
          <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
          <h3 className="text-lg font-semibold mb-2">Processando Transcrição</h3>
          <p className="text-muted-foreground">
            Sua transcrição está sendo processada. Isso pode levar alguns minutos.
          </p>
        </Card>
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmationModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDelete}
        title="Excluir Transcrição"
        description="Tem certeza que deseja excluir esta transcrição? Esta ação não pode ser desfeita."
        confirmText="Excluir"
        variant="destructive"
      />
    </div>
  );
}
