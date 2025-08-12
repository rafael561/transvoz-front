'use client';

import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { useUpload } from '@/lib/hooks/use-upload';
import { X, FileAudio } from 'lucide-react';

interface UploadProgressProps {
  progress: number;
  fileName: string;
  fileSize: number;
}

export function UploadProgress({ progress, fileName, fileSize }: UploadProgressProps) {
  const { cancelUpload } = useUpload();

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <FileAudio className="h-16 w-16 mx-auto text-primary mb-4" />
        <h2 className="text-2xl font-semibold mb-2">Fazendo Upload...</h2>
        <p className="text-muted-foreground">
          Enviando seu arquivo para o servidor
        </p>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium truncate pr-4">{fileName}</span>
          <span className="text-muted-foreground">{formatFileSize(fileSize)}</span>
        </div>

        <div className="space-y-2">
          <Progress value={progress} className="h-2" />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>{progress.toFixed(1)}% concluído</span>
            <span>
              {progress < 100 ? 'Enviando...' : 'Processando...'}
            </span>
          </div>
        </div>
      </div>

      <div className="flex justify-center">
        <Button 
          variant="outline" 
          size="sm" 
          onClick={cancelUpload}
          disabled={progress >= 100}
        >
          <X className="h-4 w-4 mr-2" />
          Cancelar Upload
        </Button>
      </div>
    </div>
  );
}
