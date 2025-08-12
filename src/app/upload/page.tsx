'use client';

import { Card } from '@/components/ui/card';
import { FileUpload } from '@/components/upload/file-upload';
import { UploadProgress } from '@/components/upload/upload-progress';
import { Button } from '@/components/ui/button';
import { useUpload } from '@/lib/hooks/use-upload';
import { ArrowLeft, CheckCircle, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function UploadPage() {
  const { uploadState, startTranscription } = useUpload();
  const router = useRouter();

  const handleTranscriptionStart = async () => {
    if (uploadState.uploadedFile) {
      const result = await startTranscription(uploadState.uploadedFile.id);
      if (result.success) {
        router.push(`/transcriptions/${result.transcriptionId}`);
      }
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/dashboard">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Voltar
          </Link>
        </Button>
        <div>
          <h1 className="text-3xl font-bold">Upload de Áudio</h1>
          <p className="text-muted-foreground">
            Faça upload do seu arquivo de áudio para transcrição
          </p>
        </div>
      </div>

      {/* Upload States */}
      {!uploadState.isUploading && !uploadState.uploadedFile && !uploadState.error && (
        <Card className="p-8">
          <FileUpload />
        </Card>
      )}

      {uploadState.isUploading && (
        <Card className="p-8">
          <UploadProgress 
            progress={uploadState.progress}
            fileName={uploadState.currentFile?.name || ''}
            fileSize={uploadState.currentFile?.size || 0}
          />
        </Card>
      )}

      {uploadState.uploadedFile && (
        <Card className="p-8">
          <div className="text-center space-y-4">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto" />
            <h2 className="text-2xl font-semibold">Upload Concluído!</h2>
            <div className="text-muted-foreground space-y-1">
              <p>Arquivo: {uploadState.uploadedFile.originalFilename}</p>
              <p>Tamanho: {(uploadState.uploadedFile.fileSize / 1024 / 1024).toFixed(2)} MB</p>
              {uploadState.uploadedFile.durationSeconds && (
                <p>Duração: {Math.floor(uploadState.uploadedFile.durationSeconds / 60)}min {uploadState.uploadedFile.durationSeconds % 60}s</p>
              )}
            </div>
            
            <div className="flex gap-4 justify-center pt-4">
              <Button onClick={handleTranscriptionStart} size="lg">
                Iniciar Transcrição
              </Button>
              <Button variant="outline" onClick={() => window.location.reload()}>
                Novo Upload
              </Button>
            </div>
          </div>
        </Card>
      )}

      {uploadState.error && (
        <Card className="p-8">
          <div className="text-center space-y-4">
            <AlertCircle className="h-16 w-16 text-red-500 mx-auto" />
            <h2 className="text-2xl font-semibold">Erro no Upload</h2>
            <p className="text-muted-foreground">{uploadState.error}</p>
            <Button onClick={() => window.location.reload()}>
              Tentar Novamente
            </Button>
          </div>
        </Card>
      )}

      {/* Upload Guidelines */}
      <Card className="p-6">
        <h3 className="font-semibold mb-4">Diretrizes para Upload</h3>
        <div className="grid md:grid-cols-2 gap-6 text-sm">
          <div>
            <h4 className="font-medium mb-2">Formatos Suportados</h4>
            <ul className="space-y-1 text-muted-foreground">
              <li>• MP3, WAV, M4A, FLAC</li>
              <li>• AAC, OGG, MP4 (áudio)</li>
              <li>• Qualidade mínima: 16kHz</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-2">Recomendações</h4>
            <ul className="space-y-1 text-muted-foreground">
              <li>• Tamanho máximo: 200MB</li>
              <li>• Duração máxima: 4 horas</li>
              <li>• Áudio claro sem ruídos</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}
